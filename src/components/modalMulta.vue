<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Multa</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
            <table class="tabela1">
              <tr>
                <td>Valor:</td>
                <td>Modo de cálculo:</td>
              </tr>
              <tr>
                <td>
                  <inputNum  :valor='percentual' name="percentual" @change="percentual = limpaNum( $event.target.value) "  />
                </td>
                <td>
                  <select class="select1" v-model="tipo_calculo">
                    <option  value="p">Aplicar percentual</option>
                    <option  value="d">Multa diária</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td colspan="2">
                    <input type="checkbox"  v-model="multa_sobre_juros" @change="multa_sobre_juros = $event.target.checked "> Desejo calcular a multa sobre o juros
                </td>
              </tr>
            </table>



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
        percentual: '1',
        tipo_calculo: 'p',
        multa_sobre_juros: false
    };
  },
  methods: {
    openModal() {
        this.visible = true;

        if (typeof this.eventStore.infoCalc.multa !== 'undefined') {
            this.tipo_calculo = this.eventStore.infoCalc.multa.tipo_calculo
            this.multa_sobre_juros = this.eventStore.infoCalc.multa.multa_sobre_juros
            this.percentual = this.eventStore.infoCalc.multa.percentual
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        var info = {
            percentual: this.percentual,
            tipo_calculo: this.tipo_calculo,
            multa_sobre_juros: this.multa_sobre_juros
        }

        this.eventStore.enviaDados("multi", { "multa": info } )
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