import Vue from 'vue'
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/dist/sweetalert2.css'

Vue.prototype.$swal = Swal.mixin({ confirmButtonColor: '#FFFFFF' })
