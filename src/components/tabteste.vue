<template>
  <div>

    <a href="#" class="btn btn-primary" @click="addCol">ver mais ou menos</a>
    <br />
    <table class="tabela10">
      <tr>
        <td>aaaaaaaa</td>
        <td>bbbbbbbb</td>
        <!-- <transition name="fade"> -->
            <td :class="fClass"> 
                <div :class="fClass2">   
                ccccccc
                </div>
            </td> 
        <!-- </transition>  -->
        <td>ddddddd</td>
      </tr>
      <!-- <tr>
        
        <td>eeeeeee</td>
        <transition name="fade">
        <td>
            <div v-if="isVisible">fffffffff</div>
            
        </td>  
        </transition>
      
      </tr> -->
    </table>

  </div>
</template>

<script>



  export default {
    data () {
      return {
        isVisible: true
      }
    },
    methods: {
      addCol() {
        this.isVisible = !this.isVisible
      },

    },
    computed: {
        fClass() {
            return this.isVisible ? 'coluna_aberta' : 'coluna_fechada'
        },
        fClass2() {
        return this.isVisible ? 'coluna_aberta' : 'coluna_fechada'
      }
    }

  } 
</script>

<style>

.coluna_fechada {
    padding: 0px !important;
    width: 0px;
    /* border: 0px !important; */
    color: #fff !important;

    -webkit-transition: width 1s ease-in-out;
    -moz-transition: width 1s ease-in-out;
    -o-transition: width 1s ease-in-out;
    transition: width 1s ease-in-out;
}
.coluna_aberta {
    -webkit-transition: width 1s ease-in-out;
    -moz-transition: width 1s ease-in-out;
    -o-transition: width 1s ease-in-out;
    transition: width 1s ease-in-out;

    width:100px;
}

.div_coluna_aberta {
    -webkit-transition: width 1s ease-in-out;
    -moz-transition: width 1s ease-in-out;
    -o-transition: width 1s ease-in-out;
    transition: width 1s ease-in-out;
    text-overflow: ellipsis;
    width:100px;
}

.div_coluna_fechada {
    padding: 0px !important;
    width: 0px;
    border: 0px !important;
    color: transparent;

    -webkit-transition: width 1s ease-in-out;
    -moz-transition: width 1s ease-in-out;
    -o-transition: width 1s ease-in-out;
    transition: width 1s ease-in-out;
    text-overflow: ellipsis;
}

.tabela10 {
  width: 89%;
  border-collapse: collapse;
  /* border: 1px solid red; */
  margin: 20px;
}

.tabela10 td {
    border: 1px solid #ddd;
    padding: 5px;
    text-align: center;
}



</style>