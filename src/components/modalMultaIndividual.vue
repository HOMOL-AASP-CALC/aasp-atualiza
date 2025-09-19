<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Multa</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
          <input type="radio"  value="1" v-model="info.modo" :checked="info.modo=='1'"> Não desejo calcular multa sobre esse valor<br />
            <input type="radio"  value="3" v-model="info.modo" :checked="info.modo=='3'"> Usar a multa padrão <br />
            <input type="radio"  value="2" v-model="info.modo" :checked="info.modo=='2'"> Desejo calcular a multa utilizando a tabela abaixo<br />
          
          <div v-if="info.modo=='2'">
            <table class="tabela1">
              <tr>
                <td>Valor:</td>
                <td>Modo de cálculo:</td>
              </tr>
              <tr>
                <td>
                  <inputNum  :valor='info.percentual' name="info.percentual" @change="info.percentual = limpaNum( $event.target.value ) "  />
                </td>
                <td>
                  <select class="select1" v-model="info.tipo_calculo">
                    <option  value="p">Aplicar percentual</option>
                    <option  value="d">Multa diária</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td colspan="2">
                    <input type="checkbox"  v-model="info.multa_sobre_juros" @change="info.multa_sobre_juros = $event.target.checked "> Desejo calcular a multa sobre os juros
                </td>
              </tr>
              <tr>
                <td colspan="2">
                    <input type="checkbox"  v-model="info.multa_valor_vincendo" @change="info.multa_valor_vincendo = $event.target.checked "> Calcular multa sobre valor vincendo
                </td>
              </tr>
              <tr>
                <td colspan="2">
                    <input type="checkbox"  v-model="info.multa_sobre_valor_original" @change="info.multa_sobre_valor_original = $event.target.checked "> Calcular multa sobre o valor original (sem correção)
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
    Modal, inputNum , 
  },
  mixins: [ calcUtil, func ],
  data() {
    return {
      visible: false,
      idItem: -1,
      info: {
        modo: '3',
        percentual: '1',
        tipo_calculo: 'p',
        multa_sobre_juros: false,
        multa_valor_vincendo: false,
        multa_sobre_valor_original: false
      }
    };
  },
  methods: {
    openModal(id) {
        this.visible = true;
        var n = this.eventStore.listaCalc.findIndex( x => x.id == id )
        this.idItem = n 

        if (typeof this.eventStore.listaCalc[this.idItem ].multa !== 'undefined') {
            this.info = this.eventStore.listaCalc[this.idItem ].multa
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        this.eventStore.enviaDados("multi", {  "idItem": this.idItem, "multa": this.info } )
        this.close () 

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
  width: 500px;
  min-height: 200px;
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