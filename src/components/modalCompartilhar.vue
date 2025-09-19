<template>
  <div id="app">
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Compartilhar</template>
      <template v-slot:body >
        <div  class="modal_div_principal">
  
          <div class="div_pessoas" v-if="!novoLista.length && !solicitarEmail  && !mensagemFinal">
                <b>Pessoas com acesso:</b>
                <table class="tabela">
                    <tr>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Tipo Acesso</th>
                        <th>Remover</th>
                    </tr>
                    <tbody v-for="(i, index) in usuariosCompartilhados">
                        <tr>
                            <td>{{i.nome}}</td>
                            <td>{{i.email}}</td>
                            <td>
                              <span v-if="usuariosCompartilhados[index].acesso == 'p'">Proprietário</span>
                              <span v-if="usuariosCompartilhados[index].acesso != 'p'">
                                <select v-model="usuariosCompartilhados[index].acesso" @change="mudaPermissao(i.id, usuariosCompartilhados[index].acesso)"> 
                                  <option value="e">Editar</option>
                                  <option value="v">Visualizar</option>
                                </select> 
                               </span>
              
                            </td>  
                            <td class="icone_apagar"><span v-if="i.acesso!='p'"><span @click='removerAcesso(i.id)'><font-awesome-icon icon="circle-xmark" class="icone_apagar"/></span></span></td>                          
                        </tr>
                    </tbody>
                </table>

                <div v-if="usuariosEspera.length >0">
                  <br />
                  <b>Aguardando cadastro no site:</b>
                  <table class="tabela">
                      <tr>
                          <th>Email</th>
                          <th>Tipo Acesso</th>
                          <th>Remover</th>
                      </tr>
                      <tbody v-for="(i , index) in usuariosEspera">
                          <tr>
                
                              <td>{{i.email}}</td>
                              <td>
                                <select v-model="usuariosEspera[index].acesso" @change="mudaPermissaoEspera(i.email, usuariosEspera[index].acesso)"> 
                                  <option value="e">Editar</option>
                                  <option value="v">Visualizar</option>
                                </select> 
                              </td>
                              <td @click='removerAcessoListaEspera(i.email)' class="icone_apagar"><font-awesome-icon icon="circle-xmark" class="icone_apagar"/></td>                          
                          </tr>
                      </tbody>
                  </table>
                </div>
                <a @click="mostrarInputEmail" class="linkAcrescenta">Acrescentar mais e-mails</a>
            </div>

            <div class="div_pessoas" v-if="novoLista.length  && !mensagemFinal">
                <table class="tabela">
                    <tr>
                        <th style="text-align: left;">Usuário / E-mail</th>
                        <th>Visualizar</th>
                        <th v-if="podeEditar">Editar</th>
                    </tr>
                    <tbody v-for="(item, index) in novoLista">
                        <tr>
                            <td  style="text-align: left;">{{ item.email  }}</td>
                            <td v-if="podeEditar"><input type=radio value='v' :name="`m${index}`"   v-model="novoLista[index].acesso" ></td>
                            <td v-if="podeEditar"><input type=radio value='e' :name="`m${index}`"   v-model="novoLista[index].acesso"></td>
                            <td v-if="!podeEditar">Visualizar</td>
                        </tr>
                    </tbody>
                </table>
                <a @click="mostrarInputEmail" class="linkAcrescenta">Acrescentar mais e-mails</a>
                <br />
            </div>

            <div class="div_input1" v-if="solicitarEmail && !mensagemFinal">
                <p style="line-height: 30px;">
                    Digite o e-mail que você deseja compartilhar este cálculo:<br />
                    <inputAutoComplete ref="inputAutoComplete1" v-model:strEmail="novoEmail" @update="novoEmail= $event"  :items="usuariosCompartilhadosPassado2" /> 
                </p>      
            </div>

            
            <div v-if="mensagemFinal">
              <p>Este cálculo foi compartilhado. <br />
                O usuário será notificado por e-mail.</p>
            </div>
            

           <!-- <button  type="button"   class="btn-open-modal"  @click="close" aria-label="Close Modal" v-if="!novoLista.length"> Fechar </button> -->
           <button  type="button" class="btn-open-modal"  @click="close"   aria-label="Close Modal" v-if="!mensagemFinal"> Cancelar </button>
           <button  type="button" class="btn-open-modal btn-open-modal2"  @click="compartilharForm"   aria-label="Close Modal" v-if="novoLista.length && !solicitarEmail && !mensagemFinal">Compartilhar</button>
           <button  type="button" class="btn-open-modal btn-open-modal3"  @click="addEmail" aria-label="Close Modal" v-if="solicitarEmail && !mensagemFinal">{{ textoComaprtilhar1 }}</button>
           <button  type="button" class="btn-open-modal btn-open-modal3"  @click="close" aria-label="Close Modal" v-if="mensagemFinal">OK</button>
           <!-- resultado acima:  {{  novoEmail  }} -->
          </div>
      </template>
    </Modal>
  </div>
</template>

<script>

import axios from "axios";
import Modal from "./modal.vue";
import inputAutoComplete from "./inputAutoComplete.vue";
import { useEventStore } from '../store/EventStore'

export default {
  name: "App",
  components: {
    Modal, 
    inputAutoComplete
  },
  setup() {
            const eventStore = useEventStore() 
            return {
                eventStore
            }
        },
  data() {
    return {
        visible: false,
        solicitarEmail: true,
        novoEmail: '',
        novoLista: [], 
        usuariosCompartilhados: [], 
        usuariosEspera: [],
        usuariosCompartilhadosPassado: [],
        usuariosCompartilhadosPassado2: [],
        notificar: true,
        texto_notificacao: '',
        valorInicial1: '',
        textoComaprtilhar1: 'Compartilhar',
        mensagemFinal: false
    };
  },
  mounted () {
    // this.getListaUsuariosCompartilhadosPassado()
  },
  methods: {
    openModal() {
      var that = this
      this.visible = true;
      this.novoLista = [] 
      this.novoEmail = '' 
      this.mensagemFinal = false 
      this.textoComaprtilhar1 = 'Compartilhar' 
      this.getListaUsuarios()
      this.getListaUsuariosCompartilhadosPassado() 
      if (this.$refs['inputAutoComplete1']) {
        this.$refs['inputAutoComplete1'].limparInput ()
      }
      this.solicitarEmail = false 

      setTimeout( function() {
        // console.log('that.usuariosCompartilhados.length ', that.usuariosCompartilhados.length)
        if (that.usuariosCompartilhados.length <= 0) {
          that.solicitarEmail = true
        } 
      }, 1000)
    },
    async getListaUsuarios  (id) {
      await this.eventStore.getListaUsuarios(id)
      this.usuariosCompartilhados = this.uCompartilhados.filter(item => item.id>0) 
      this.usuariosEspera = this.uCompartilhados.filter(item => item.id<0) 
    },
    getListaUsuariosCompartilhadosPassado () {
      var that = this
      this.usuariosCompartilhadosPassado2 = []
      var url1 = this.hostAPIGeral+'/share/usuarioCompartilhadosPassado/'+this.idCalc 
      axios.get(url1).then(function(res) {
        that.usuariosCompartilhadosPassado = res.data
        for (var i in res.data) {
          var u = res.data[i].usuario
          that.usuariosCompartilhadosPassado2.push( u ) 
        }
      })
    },
    close() {
      this.visible = false;
    },
    addEmail() {
      this.$refs['inputAutoComplete1'].verificaSearch () 
      // console.log('resultadoCorreto', this.$refs['inputAutoComplete1'].resultadoCorreto () )
      if (this.novoEmail != '' && this.$refs['inputAutoComplete1'].resultadoCorreto () ) {
        // console.log('passei mCompartilhar 176')
        this.novoLista.push({ email: this.novoEmail, acesso: 'v'} )
        this.novoEmail = ''
        this.$refs['inputAutoComplete1'].limparInput () 
        this.solicitarEmail = false
        this.textoComaprtilhar1 = 'Adicionar e-mail'
      } else {
        this.solicitarEmail = true
      }
    },
    mostrarInputEmail () {
      this.solicitarEmail = true
    },
    compartilharForm () { 
        var url1 = this.hostAPIGeral+'/share/addUsuario' 
        var dados = {
            idCalc: this.idCalc ,
            usuarios: this.novoLista,
            tipoCalc: 'atual'
        }
        var that = this 
        axios.post(url1, dados, { withCredentials: true }).then(function(res) {
            // console.log(res.data)
            that.usuariosCompartilhados = res.data 
        })
        this.mensagemFinal = true 
    },
    removerAcesso( idLogin ) {
        var url1 = this.hostAPIGeral+`/share/removerUsuario/${this.idCalc}/atualiza/${idLogin}`
        // console.log(url1) 
        var that = this
        axios.get(url1).then(function() { 
          that.getListaUsuarios()
        })
    },
    removerAcessoListaEspera( email ) {
        var url1 = this.hostAPIGeral+`/share/removerAcessoListaEspera`
        var dados = { email, idCalc: this.idCalc }
        // console.log(url1, dados) 
        var that = this
        axios.post(url1, dados).then(function() { 
          that.getListaUsuarios()
        })
    },
    mudaPermissao( idLogin, novaPermissao ) {
        var url1 = this.hostAPIGeral+`/share/mudaPermissao/${this.idCalc}/${idLogin}/${novaPermissao}`
        // console.log(url1) 
        var that = this
        axios.get(url1).then(function() { 
          that.getListaUsuarios()
        })
    },
    mudaPermissaoEspera( email, novaPermissao ) {
        var url1 = this.hostAPIGeral+`/share/mudaPermissaoEspera`
        var dados = { email, novaPermissao, idCalc: this.idCalc }
        // console.log(url1) 
        var that = this
        axios.post(url1, dados).then(function() { 
          that.getListaUsuarios()
        })
    },
  },
  computed: {
    uCompartilhados () {
      return  this.eventStore.uCompartilhados 
    },
    plan_v () {
      return  this.eventStore.variaveis 
    },
    hostAPIGeral () {
        return this.eventStore.hostAPIGeral
    },
    idCalc () {
        return this.eventStore.idCalc
    },
    podeEditar () {
      return this.eventStore.permissao=='e'
    }
  }
};
</script>

<style >

.div_input1 {
    width: 500px;
}

.div_pessoas {
    margin-top: 20px;
    width: 500px;
    /* background-color: goldenrod; */
}

.tabela {
  width: 100%;
  border: 1px solid #ddd;
  border-collapse: collapse;
  margin-top: 20px;
}


.tabela td {
  padding: 10px;
  text-align: center;
  border: 1px solid #ddd;
}

.tabela th {
  padding: 10px;
  text-align: center;
  border: 1px solid #ddd;
  font-size: 12px;
}


.btn-open-modal2 {
    width: none;
    min-width: 100px !important;
}

.btn-open-modal3 {
  white-space: nowrap;
  width: none;
    min-width: 100px !important;
}

.texto_notificacao {
    width: 500px;
    height: 100px;
    border: 1px solid #DDD;
    border-radius: 4px;
}

.input_novoEmail {
    width: 100% !important;
    height: 35px !important;
    /* margin-right: 10px; */
}

.btn-add { 
  color: #000;
  background: #eee;
  border: 2px solid #ccc;
  border-radius: 4px;
  margin: 20px auto;
  /* padding: 6px; */
  width: 300px;
  cursor: pointer;
  margin-right: 10px;
}

.icone_apagar {
  color: #B71C1C;
  cursor: pointer;
}

.linkAcrescenta {
  line-height: 30px;
  color: darkblue;
  cursor: pointer;
}

</style> 