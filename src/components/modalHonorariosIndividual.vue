<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Honorários</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">


            <table class="tabela1">
              <tr>
                <td colspan="2">Deseja calcular honorários sobre esta parcela?</td>
              </tr>
              <tr>
                <td colspan="2">
                  <input type="radio"  value="1" v-model="info.modo" :checked="info.modo=='1'"> Sim<br />
                  <input type="radio"  value="3" v-model="info.modo" :checked="info.modo=='3'"> Não<br />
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

  data() {
    return {
      visible: false,
      info: {  modo: '3' },
      idItem: -1 
    };
  },
  methods: {
    openModal(id) {
        this.visible = true;
        var n = this.eventStore.listaCalc.findIndex( x => x.id == id )
        this.idItem = n  
        this.info.modo = '1'

        if (typeof this.eventStore.listaCalc[ this.idItem  ].honorarios !== 'undefined') {
            this.info = this.eventStore.listaCalc[ this.idItem ].honorarios
        }
    },
    close() {
      this.visible = false;
    },
    enviaForm () {
        this.eventStore.enviaDados("multi", { "idItem": this.idItem, "honorarios": this.info } )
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