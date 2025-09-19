<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Repetir valores</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">

             <div >
            <br />
            <table class="tabela1">
              <tr>
                <td>
                  Data inicial: 
                </td>
                <td>
                  <inputData v-model="data_inicial"  @change="data_inicial = $event.target.value" :errado="erro_data_inicial" />
                </td>
              </tr>

              <tr>
                <td>
                   Data final: 
                </td>
                <td>
                  <inputData v-model="data_final"  @change="data_final = $event.target.value" :errado="erro_data_final" />
                </td>
              </tr>

              <tr>
                <td>
                  Valor: 
                </td>
                <td>
                  <inputNum :valor="valor"  @change="valor=limpaNum( $event.target.value )" />
                </td>
              </tr>

              <tr>
                <td colspan=2>
              <input type="radio"  value="m" v-model="tipo" :checked="tipo=='m'"> Repetir valor a cada mês <br />
            </td>
            </tr>
              <tr>
                <td colspan=2>
                    <input type="radio"  value="d" v-model="tipo" :checked="tipo=='d'"> Repetir valor diariamente <br />
                </td>
            </tr>
            </table>
           </div>

           <button  type="button"   class="btn-open-modal"  @click="enviaForm"   aria-label="Close Modal"> OK </button>
           <button  type="button"   class="btn-open-modal"  @click="close"   aria-label="Close Modal"> Cancelar </button>
        </div>
      </template>
    </Modal>

</template>

<script>
import { useEventStore } from '../store/EventStore'
import Modal from "./modal.vue";
import inputData from './inputData.vue'
import inputNum from './inputNum.vue'
import calcUtil from '../plugins/calcUtil' 
import func from '../plugins/func'

export default {
  setup() {
      const eventStore = useEventStore() 
      return {
        eventStore
      }
  },
  components: {
    Modal, inputData, inputNum , 
  },
  mixins: [ calcUtil, func ],
  data() {
    return {
        visible: false,
        data_inicial: '', 
        data_final: '',
        erro_data_inicial: 0,
        erro_data_final: 0,
        tipo: 'm', 
        valor: 0 
    };
  },
  methods: {
    resetErros () {
      this.erro_data_inicial = 0
      this.erro_data_final = 0
    },
    openModal() {
      this.visible = true;
      this.resetErros() 
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
      this.resetErros() 

      var info = {
        data_inicial: this.data_inicial,
        data_final: this.data_final,
        valor: this.valor,
        tipo: this.tipo,
      }

    
      var formOk = true
      
      if ( !this.dataOk(info.data_inicial) ) {
        this.erro_data_inicial = 1
        formOk = false
      }

      if ( !this.dataOk(info.data_final) ) {
        this.erro_data_final = 1
        formOk = false
      }

      if (formOk) {
        this.eventStore.enviaDados("repetir", { info } )
        this.close () 
      }


    }
  }
};
</script>

<style scoped>

.select1 {
  border: 1px #ddd solid;
  max-width: 400px;
  padding: 3px;
  border-radius: 5px;
}

.select2 {
  border: 1px #ddd solid;
  max-width: 180px;
  padding: 3px;
  border-radius: 5px;
}

.div_master {
  width: 320px;
  min-height: 300px;
}

.tabela1 {
  border: 1px #ddd solid;
  width: 100%;
  border-spacing: 0px;
  border-collapse: collapse;
}

.tabela1  td {
  padding: 8px;
  border: 1px #ddd solid;
  text-align: left;
  vertical-align: top;
}


</style> 