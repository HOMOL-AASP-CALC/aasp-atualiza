<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Honorários sucumbenciais</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">


            <table class="tabela1">
              <tr>
                <td colspan="2">Forma de cálculo dos honorários:</td>
              </tr>
              <tr>
                <td colspan="2">
                  <input type="radio"  value="p" v-model="info.modo" :checked="info.modo=='p'"> Abaixo vou digitar um percentual para ser aplicado no final do cálculo<br />
                  <input type="radio"  value="v" v-model="info.modo" :checked="info.modo=='v'"> Abaixo vou digitar um valor em R$ que será somado no fim do cálculo <br />
                </td>
              </tr>

              <tr>
                <td>Valor:</td>
                <td><inputNum  :valor='info.valor'  @change="info.valor = limpaNum( $event.target.value)"  /></td>
              </tr>
<!-- 
              <tr>
                <td colspan="2">
                  <input type="checkbox"   v-model="info.segregar" :checked="info.segregar==true"> Segregar o valor dos honorários do valor total<br />
                </td>
              </tr> -->
             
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
  mixins: [ func ],
  data() {
    return {
      visible: false,
      info: {
        modo: 'p',
        valor: 10,
        segregar: false
      }
    };
  },
  methods: {
    openModal() {
        this.visible = true;

        if (typeof this.eventStore.infoCalc.sucumbencias !== 'undefined') {
            this.info = this.eventStore.infoCalc.sucumbencias
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        this.eventStore.enviaDados("multi", { "sucumbencias": this.info } )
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
  width: 600px;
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