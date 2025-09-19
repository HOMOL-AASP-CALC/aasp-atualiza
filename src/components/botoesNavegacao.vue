<template>
  <div>

    <button v-if="!usuarioBloqueado" :class='btnCompartilhado()' style="margin-right: 220px;" @click="compartilhar()" title="compartilhar">
        <font-awesome-icon icon="users" />
    </button>

    <button :class='{btnNormal: !temAlgumaMensagemErro()}' style="margin-right: 170px;" @click="listaCalculo()" title="Retornar ao menu">
        <font-awesome-icon icon="bars" />
    </button>

    <button :class='{btnNormal: !temAlgumaMensagemErro()}' style="margin-right: 120px;" @click="repetir()" title="repetir">
        <font-awesome-icon icon="repeat" />
    </button>

      
    <button :class='{btnNormal: !temAlgumaMensagemErro() ,  btnInativo: temAlgumaMensagemErro()}' style="margin-right: 70px;"  @click="verPDF()">
        <font-awesome-icon icon="file-pdf"  title="Ver PDF do cálculo"/>
    </button>

    <button :class='{btnNormal: !temAlgumaMensagemErro(), btnInativo: temAlgumaMensagemErro()}' style="margin-right: 20px;"  @click="verHTML()">
        <font-awesome-icon icon="print"  title="Versão para imprimir o cálculo" />
    </button>
  </div>
</template>

<script>
import { useEventStore } from '../store/EventStore'

    export default {
        setup() {
            const eventStore = useEventStore() 
            return {
                eventStore
            }
        },
        data () {
            return {
                mostraTudo: true
            }
        },
        methods: {
            verPDF () {
                if (!this.temAlgumaMensagemErro()) {
                    window.open( `${this.eventStore.hostSOCKET}${this.eventStore.pastaServidor}/pdf/`+this.eventStore.idCalc );    
                }
            },
            verHTML () {
                if (!this.temAlgumaMensagemErro()) {
                    var x = `${this.eventStore.hostSOCKET}${this.eventStore.pastaServidor}/html/`+this.eventStore.idCalc  
                    window.open(x);
                }
            },
            
            listaCalculo () {
                let host = this.eventStore.hostAPP
                window.location = `${host}/lista/atual` 
            },
            compartilhar () {
                this.showModal ("mCompartilhar")
            },
            repetir () {
                this.showModal ("mRepetir")
            },
            showModal (referencia) {
                this.$parent.$refs[referencia].openModal () 
            },
            btnCompartilhado () {
                // console.log('btn', this.uCompartilhados)
                return {
                    'btnNormal': !this.temAlgumaMensagemErro(),
                    'btnCompartilhado': (this.uCompartilhados.length > 1)
                }
            },
            temAlgumaMensagemErro () {
                if (this.eventStore.infoCalc.diaAtualizacaoErro != '') {
                    return true
                }
                for (var i in this.eventStore.listaCalc) {
                    if (this.eventStore.listaCalc[i].diaErro == 5) {
                        return true
                    }
                }
                return false;
            }
        },
        computed: {
            uCompartilhados () {
                return this.eventStore.uCompartilhados
            },
            usuarioBloqueado () {
                var u = this.eventStore   
                // return u.v_logado_sso==1 || u.multiUsuario;
                return  u.multiUsuario;
            },


        }
    }
</script>

<style scoped>

.btnNormal {
    border-radius: 100%;
    border: 0px;
    background-color: #01579b;
    color: #fff;
    width: 40px;
    height: 40px;
    font-size: 15px;
    position: fixed;
    display: block;
    right: 0;
    bottom: 0;
    z-index: 3;
    cursor: pointer;
    margin-bottom: 40px;
    padding: 0px;
}


.btnInativo {
    border-radius: 100%;
    border: 0px;
    background-color: #d2d7e9ef;
    color: #fff;
    width: 40px;
    height: 40px;
    font-size: 15px;
    position: fixed;
    display: block;
    right: 0;
    bottom: 0;
    z-index: 3;
    cursor: not-allowed;
    margin-bottom: 40px;
    padding: 0px;
}

.btnCompartilhado {
    background-color: #31b07b !important;
}

.btnCompartilhado:hover {
    background-color: #27815c !important;
}

.btnNormal:hover {
	background-color: 	#2F75AD;
}



</style>
