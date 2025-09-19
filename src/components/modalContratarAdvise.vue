<template>
    <Modal v-show="visible" @close="close">
        <template v-slot:header></template>
        <template v-slot:body >
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content">
                    <div class="modal-header border-0">
                        <button
                            class="btn-close"
                            type="button"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                            @click="visible=false;"
                        >X</button>
                    </div>

                    <div class="modal-body needs-validation pt-0">
                        <div role="main" id="mkt-formulario-debit-v1-e7ca2cf890e6283970f8"></div>
                    </div>
            </div>
        </div>
        </template>
    </Modal>
</template>

<script>
import Modal from "./modal2.vue";

export default {
  mounted() {
        if (!window.RDStationForms) {
        const script = document.createElement("script");
        script.src =
            "https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js";
        script.async = true;
        script.onload = () => {
            if (window.RDStationForms) {
                new window.RDStationForms(
                    "mkt-formulario-debit-v1-e7ca2cf890e6283970f8",
                    "UA-88112069-1"
                ).createForm();
            }
        };
        document.body.appendChild(script);
    } else {
        new window.RDStationForms(
            "mkt-formulario-debit-v1-e7ca2cf890e6283970f8",
            "UA-88112069-1"
        ).createForm();
    }
  },
    data() {
        return {
            visible: false,
        }
    },
    methods: {
        openModal() {
            this.visible = true;
        },
        close() {
            this.visible = false;
        }
    },
    components: { Modal }
}




</script>