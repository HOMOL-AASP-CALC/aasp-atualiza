<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Multa do art. 523 NCPC</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">
          <b>Selecione os itens que compõe a base do cálculo da multa:</b><br /><br />

          <input type="checkbox"  v-model="info.valor_atualizado" @change="info.valor_atualizado = $event.target.checked "> Valor atualizado<br />
          <input type="checkbox"  v-model="info.juros_moratorios" @change="info.juros_moratorios = $event.target.checked "> Juros moratórios<br />
          <input type="checkbox"  v-model="info.juros_compensatorios" @change="info.juros_compensatorios = $event.target.checked "> Juros compensatórios<br />
          <input type="checkbox"  v-model="info.multa" @change="info.multa = $event.target.checked "> Multa<br />
          <input type="checkbox"  v-model="info.selic" @change="info.selic = $event.target.checked "> Selic<br />
          <input type="checkbox"  v-model="info.honorarios" @change="info.honorarios = $event.target.checked "> Honorários<br />
          <input type="checkbox"  v-model="info.sucumbencias" @change="info.sucumbencias = $event.target.checked "> Honorários sucumbenciais<br />
          <input type="checkbox"  v-model="info.custas" @change="info.custas = $event.target.checked "> Custas atualizadas<br />
          

          <br />
          <b>Opções:</b><br /><br />
          <input type="checkbox"  v-model="info.honorarios523_a_parte" @change="info.honorarios523_a_parte = $event.target.checked "> Calcular a parte os Honorários ref. a multa 523 NCPC<br />
          <div  v-if="info.honorarios523_a_parte">
            <input type="radio" name="metodologia" v-model="info.metodologia_h523" @change="info.metodologia_h523 = $event.target.value " value="1"> Incluir a multa 523 na base do cálculo<br />
            <input type="radio" name="metodologia" v-model="info.metodologia_h523" @change="info.metodologia_h523 = $event.target.value " value="2"> Não incluir a multa na base do cálculo<br />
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

import calcUtil from '../plugins/calcUtil' 

export default {

  setup() {
      const eventStore = useEventStore() 
      return {
        eventStore
      }
  },
  components: {
    Modal,  
  },
  mixins: [ calcUtil ],
  data() {
    return {
      visible: false,
      info: {
        valor_atualizado: false,
        juros_moratorios: false,
        juros_compensatorios: false,
        multa: false,
        honorarios: false,
        sucumbencias: false,
        selic: false,
        custas: false,
        honorarios523_a_parte: false,
        metodologia_h523: "1",
      }
    };
  },
  methods: {
    openModal() {
        this.visible = true;

        if (typeof this.eventStore.infoCalc.multa523 !== 'undefined') {
            this.info  = this.eventStore.infoCalc.multa523 
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        this.eventStore.enviaDados("multi", { "multa523": this.info } )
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