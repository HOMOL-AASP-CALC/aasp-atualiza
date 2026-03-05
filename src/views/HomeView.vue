<script setup>


import formCalc from '../components/formCalc.vue'

import modalJuros from '../components/modalJuros.vue'
import modalMulta from '../components/modalMulta.vue'
import modalCompartilhar from '../components/modalCompartilhar.vue'
import modalHonorarios from '../components/modalHonorarios.vue'
import modalSucumbencias from '../components/modalSucumbencias.vue'
import modalMulta523 from '../components/modalMulta523.vue'
import modalCustas from '../components/modalCustas.vue'
import modalJurosIndividual from '../components/modalJurosIndividual.vue'
import modalHonorariosIndividual from '../components/modalHonorariosIndividual.vue'
import modalMultaIndividual from '../components/modalMultaIndividual.vue'
import modalIndexador from '../components/modalIndexador.vue'
import modalRepetir from '../components/modalRepetir.vue'

import modalContratar from '../components/modalContratarAdvise.vue'

import botoesNavegacao from '../components/botoesNavegacao.vue'
import carregando from '../components/carregando.vue'
import topoAASP from '../components/topo_aasp.vue'



</script>

<template>
  <div>
    <carregando />
    <topoAASP />


    <formCalc />
    <modalJuros ref="mJurosMoratorios" jurosForm="Moratórios" />
    <modalJuros ref="mJurosCompensatorios" jurosForm="Compensatórios" />
    <modalMulta ref="mMulta" />
    <modalCustas ref="mCustas" />
    <modalHonorarios ref="mHonorarios" />
    <modalSucumbencias ref="mSucumbencias" />
    <modalMulta523 ref="mMulta523" />
    <modalJurosIndividual ref="mJurosMIndividual" jurosForm="Moratórios" />
    <modalJurosIndividual ref="mJurosCIndividual" jurosForm="Compensatórios" />
    <modalHonorariosIndividual ref="mHonorariosIndividual" />
    <modalMultaIndividual ref="mMultaIndividual" />
    <modalIndexador ref="mIndexador" />
    <modalCompartilhar ref="mCompartilhar" />
    <modalRepetir ref="mRepetir" />
    <modalContratar ref="mContratar" />

    <botoesNavegacao />
    <br /><br /><br />
  </div>
</template>
