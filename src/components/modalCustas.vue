<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Custas</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">

          <input type="checkbox"  v-model="info.juros_moratorios" @change="info.juros_moratorios = $event.target.checked "> Juros moratórios<br />
          <input type="checkbox"  v-model="info.juros_compensatorios" @change="info.juros_compensatorios = $event.target.checked "> Juros compensatórios<br />
          <input type="checkbox"  v-model="info.multa" @change="info.multa = $event.target.checked "> Multa<br />
          <input type="checkbox"  v-model="info.selic" @change="info.selic = $event.target.checked "> Selic<br />
          <input type="checkbox"  v-model="info.honorarios" @change="info.honorarios = $event.target.checked "> Honorários<br />
          <input type="checkbox"  v-model="info.ncpc" @change="info.ncpc = $event.target.checked "> Honorários de sucumbência<br />
          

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
  mixins: [ calcUtil ],
  data() {
    return {
      visible: false,
      info: {
        juros_moratorios: false,
        juros_compensatorios: false,
        multa: false,
        honorarios: false,
        ncpc: false,
        selic: false 
      }
    };
  },
  methods: {
    openModal() {
        this.visible = true;

        if (typeof this.eventStore.infoCalc.custas !== 'undefined') {
            this.info  = this.eventStore.infoCalc.custas 
            if (typeof this.info.ncpc === 'undefined') {
              this.info.ncpc = true
            }
            if (typeof this.info.selic === 'undefined') {
              this.info.selic = true
            }
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        this.eventStore.enviaDados("multi", { "custas": this.info } )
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