import axios from 'axios'
import { defineStore } from 'pinia' 
import { io } from "socket.io-client";


function alterarIdEAtualizarUrl(novoId) {
  let url = window.location.href
  var baseUrl = url.split('?')[0];
  var novaUrl = baseUrl + "?id=" + novoId;
  
  window.history.pushState({path: novaUrl}, '', novaUrl);
}

const URL = import.meta.env.VITE_APP_SOCKET;
var opt = {transports : ['websocket'], path :'/w3050'} 
var socket = {} 

export const useEventStore = defineStore('EventStore', {
    state () {
        return {
            idCalc: 0,
            idDono: 0,
            hostAJS: import.meta.env.VITE_A_API_SERVIDOR,
            hostMAT: import.meta.env.VITE_APP_SERVIDOR_WWW,
            hostLegacy: import.meta.env.VITE_APP_SERVIDOR_LEGACY,
            hostAPP: import.meta.env.VITE_APP_FRONT,
            hostSOCKET: import.meta.env.VITE_APP_SOCKET,
            hostAPIGeral: import.meta.env.VITE_APP_SERVIDOR_API_GERAL,
            infoCalc: {  },
            listaCalc: [ ],
            ultimoId: 1,
            primeiraVez: true,
            nomeUsuario: 'xxx',
            multiUsuario: false,
            v_logado_sso: 0, 
            permissao: 'x', // 'e'  
            pastaServidor: '',
            assinante: true,  
            usuariosConectados: [],
            uCompartilhados: [],
            getIdDono: 0,
        }
    },
    actions: {
        async startStore() {
            console.log(`${this.hostAJS}/infoUsuario`)
            var r2 = await axios.get(`${this.hostAJS}/infoUsuario`, { withCredentials: true })
            // console.log('eventstore.js-1' , r2.data)
            this.nomeUsuario = r2.data.v_nome_perfil 
            this.getNomePerfil = r2.data.v_nome_perfil

            this.v_logado_sso = r2.data.v_logado_sso 
            if (r2.data.v_usuario_logado && r2.data.v_usuario_logado!='0') this.multiUsuario = true
            this.idDono = r2.data.v_id_dono

            var eventStore = useEventStore()
            eventStore.assinante = r2.data.v_assinante_atualiza
            // console.log('eventstore.js' , r2.data)
            eventStore.primeiraVez = false 

        },
        async setID(id) {
            const match = document.cookie.match(new RegExp('(^| )access_token=([^;]+)'));
            this.whiteLabelToken = match ? match[2] : null;

            var r2 = await axios.get(`${this.hostAJS}/infoUsuario`, { withCredentials: true })

            this.nomeUsuario = r2.data.v_nome_perfil 
            this.v_logado_sso = r2.data.v_logado_sso 

            if (r2.data.v_usuario_logado && r2.data.v_usuario_logado!='0') this.multiUsuario = true
            this.idDono = r2.data.v_id_dono

            if (id == 0) {  
                var i1 = await axios.get(`${this.hostAJS}/criar`, { 
                    withCredentials: true,
                    headers: { 'whitelabeltoken': this.whiteLabelToken  }
                })
                id = i1.data.idCalc
            }            

            var n = id.toString().slice(-1)
            opt.path = '/w305' +  n
            opt.query = { authWhiteLabel : this.whiteLabelToken }
            this.pastaServidor = '/s305' + n 

            var eventStore = useEventStore()
            eventStore.assinante = r2.data.v_assinante_atualiza
            socket = io(URL, opt );

            socket.on("calcDump", (dados) => {
                eventStore.primeiraVez = false 
                eventStore.infoCalc = dados.info 
                eventStore.listaCalc = dados.lista 
                if (eventStore.permissao == 'x') {
                    eventStore.permissao = dados.permissao
                }
                // if (!eventStore.assinante) {
                //     eventStore.permissao = 'v'
                // }
            
                // console.log('(eventStore.idCalc != dados.info.idCalc)', eventStore.idCalc,  dados.info.idCalc )
                if (eventStore.idCalc != dados.info.idCalc) {
                   alterarIdEAtualizarUrl(dados.info.idCalc)
                }
            
                eventStore.idCalc = dados.info.idCalc
            });
        
            socket.on("lista", (dados) => {
                var eventStore = useEventStore()
                var index_lista = eventStore.listaCalc.findIndex((item) => item.id == dados.lista.id)
                eventStore.listaCalc[index_lista] = dados.lista
                eventStore.infoCalc = dados.info 
            });

            socket.on("posicao", (dados) => {
                // console.log('posicao -- ', dados)
                var eventStore = useEventStore()
                eventStore.usuariosConectados[dados.idUsuario] = dados.campo
            });

            socket.emit('load', id)

        },
        enviaDados(campo, info) {
            // console.log('enviaDados -- ', campo, info)
            var postData = { idCalc: this.idCalc, campo, info } 
            socket.emit('set', postData)

        },
        enviaPosicao(campo, info) {
            // console.log('enviaDados -- ', campo, info)
            // if (this.nomeUsuario == 'XYZA3') {
            if (this.uCompartilhados.length > 1) {
                var postData = { idCalc: this.idCalc, idUsuario: this.idDono, campo } 
                socket.emit('posicao', postData)
            }
        },
        async getListaUsuarios (id) {
            if (!id)   id = this.idCalc
            var url1 = this.hostAPIGeral+'/share/listaUsuarios/'+id+'/atual'
            var temp = await axios.get(url1)
            this.uCompartilhados = temp.data
        },  
    }
})
