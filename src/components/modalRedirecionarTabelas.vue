<template>
    <Modal v-show="visible" @close="close">
      <template v-slot:header>Redirecionar para o novo editor de tabelas</template>
      <template v-slot:body >
        <div  class="modal_div_principal div_master">

             Você pode criar tabelas de correção monetária totalmente personalizadas.<br />
             Para isso clique no botão abaixo para ser direcionado para o editor de tabelas.<br />
             Seu cálculo será salvo e você poderá acessá-lo a qualquer momento.<br />

             <button  type="button"   class="btn-open-modal"  @click="close"   aria-label="Close Modal"> Voltar </button>
           <button  type="button"   class="btn-open-modal"  @click="enviaForm"   aria-label="Close Modal" style="width: 180px;"> Ir para o editor de tabelas </button>
           
        </div>
      </template>
    </Modal>

</template>

<script>

import Modal from "./modal.vue";


export default {
  components: {
    Modal 
  },
  data() {
    return {
      visible: false
    };
  },
  methods: {
    openModal() {
        this.visible = true;
    }, 
    close() {
      this.visible = false;
    },
    enviaForm () {
        window.location = 'https://calculadoras.debit.com.br/tabelaJudicial'
    }
  }
};
</script>
