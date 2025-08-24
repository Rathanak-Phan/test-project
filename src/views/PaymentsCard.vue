<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-4xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Payment Form -->
        <div class="bg-white rounded-2xl shadow-lg p-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Payment</h2>
          
          <!-- Payment Method Selection -->
          <div class="mb-8">
            <div class="grid grid-cols-3 gap-3 mb-6">
              <button 
                class="payment-option flex items-center justify-center p-4 border-2 rounded-xl transition-all duration-200 hover:border-blue-400 hover:shadow-md"
                :class="{ 'border-blue-500 bg-blue-50': selectedPaymentMethod === 'paypal', 'border-gray-200': selectedPaymentMethod !== 'paypal' }"
                @click="selectPayment('paypal')"
              >
                <!-- PayPal Icon -->
                <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 2.85a.77.77 0 0 1 .76-.64h8.797c2.737 0 4.524 1.321 4.524 3.613 0 .616-.097 1.189-.29 1.613.386.121.738.289 1.048.504 1.21.838 1.81 2.233 1.81 4.003 0 3.407-2.317 6.727-6.252 6.727H12.39l-.818 3.667H7.076z" fill="#253B80"/>
                  <path d="M16.17 7.367c-.442 1.891-1.824 3.045-3.808 3.045H10.15l-1.177 5.277h2.95c.384 0 .712-.28.773-.66l.033-.17.615-3.897.04-.216c.06-.38.389-.66.773-.66h.487c2.688 0 4.789-1.093 5.401-4.251.255-1.315.123-2.413-.493-3.27-.194-.268-.454-.502-.773-.688-.097-.057-.204-.108-.318-.152z" fill="#179BD7"/>
                  <path d="M15.586 7.023c-.15-.04-.308-.075-.473-.103a6.297 6.297 0 0 0-.814-.053H9.973c-.12 0-.23.049-.31.135-.088.094-.135.22-.123.35L8.195 15.81c-.038.262.16.498.425.498h3.09l.773-4.898-.024.15z" fill="#222D65"/>
                </svg>
              </button>

              <button 
                class="payment-option flex items-center justify-center p-4 border-2 rounded-xl transition-all duration-200 hover:border-blue-400 hover:shadow-md"
                :class="{ 'border-blue-500 bg-blue-50': selectedPaymentMethod === 'apple', 'border-gray-200': selectedPaymentMethod !== 'apple' }"
                @click="selectPayment('apple')"
              >
                <!-- Apple Pay Icon -->
                <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="#000"/>
                </svg>
              </button>

              <button 
                class="payment-option flex items-center justify-center p-4 border-2 rounded-xl transition-all duration-200 hover:border-blue-400 hover:shadow-md"
                :class="{ 'border-blue-500 bg-blue-50': selectedPaymentMethod === 'google', 'border-gray-200': selectedPaymentMethod !== 'google' }"
                @click="selectPayment('google')"
              >
                <!-- Google Pay Icon -->
                <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </button>
            </div>

            <div class="text-center text-gray-500 text-sm mb-6">
              or pay using credit card
            </div>

            <!-- Card Details Form -->
            <form @submit.prevent="handleSubmit">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input 
                    v-model="form.email"
                    type="email" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="your.email@example.com" 
                    required
                  >
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Card information</label>
                  <div class="space-y-0">
                    <input 
                      v-model="form.cardNumber"
                      type="text" 
                      class="w-full px-4 py-3 border border-gray-300 rounded-t-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                      placeholder="1234 1234 1234 1234" 
                      maxlength="19"
                      @input="formatCardNumber"
                    >
                    <div class="grid grid-cols-2 gap-0">
                      <input 
                        v-model="form.expiry"
                        type="text" 
                        class="px-4 py-3 border-t-0 border-r-0 border border-gray-300 rounded-bl-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                        placeholder="MM / YY" 
                        maxlength="7"
                        @input="formatExpiry"
                      >
                      <input 
                        v-model="form.cvc"
                        type="text" 
                        class="px-4 py-3 border-t-0 border border-gray-300 rounded-br-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                        placeholder="CVC" 
                        maxlength="3"
                      >
                    </div>
                  </div>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Cardholder name</label>
                  <input 
                    v-model="form.cardholderName"
                    type="text" 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="Full name on card" 
                    required
                  >
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Country or region</label>
                  <select 
                    v-model="form.country"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-colors"
                  >
                    <option value="Cambodia">Cambodia</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>
            </form>
          </div>

          <!-- Billing Address -->
          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Billing address</h3>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-4">
                <input 
                  v-model="billingAddress.firstName"
                  type="text" 
                  class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="First name"
                >
                <input 
                  v-model="billingAddress.lastName"
                  type="text" 
                  class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="Last name"
                >
              </div>
              <input 
                v-model="billingAddress.address"
                type="text" 
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                placeholder="Address"
              >
              <div class="grid grid-cols-3 gap-4">
                <input 
                  v-model="billingAddress.city"
                  type="text" 
                  class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="City"
                >
                <input 
                  v-model="billingAddress.state"
                  type="text" 
                  class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="State"
                >
                <input 
                  v-model="billingAddress.postalCode"
                  type="text" 
                  class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="Postal code"
                >
              </div>
            </div>
          </div>

          <button 
            @click="processPayment"
            :disabled="isProcessing"
            class="w-full mt-8 bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-blue-700 disabled:bg-blue-400 transition-colors focus:ring-4 focus:ring-blue-200 outline-none"
          >
            {{ isProcessing ? 'Processing...' : 'Pay now' }}
          </button>
        </div>

        <!-- Order Summary -->
        <div class="bg-white rounded-2xl shadow-lg p-8 h-fit">
          <h3 class="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
          
          <div class="space-y-4 mb-6">
            <div class="flex items-start space-x-4">
              <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                {{ courseInfo.icon }}
              </div>
              <div class="flex-1">
                <h4 class="font-semibold text-gray-900">{{ courseInfo.title }}</h4>
                <p class="text-gray-600 text-sm">{{ courseInfo.description }}</p>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-gray-900 font-semibold">${{ formatPrice(courseInfo.price) }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="border-t pt-4">
            <div class="mb-4">
              <div class="flex items-center space-x-2">
                <input 
                  v-model="discountCode"
                  type="text" 
                  class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="Discount code or gift card"
                >
                <button 
                  @click="applyDiscount"
                  class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>

            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-gray-600">Subtotal</span>
                <span class="text-gray-900">${{ formatPrice(courseInfo.price) }}</span>
              </div>
              <div class="flex justify-between" v-if="discount > 0">
                <span class="text-gray-600">Discount</span>
                <span class="text-green-600">-${{ formatPrice(discount) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-600">Tax</span>
                <span class="text-gray-900">${{ formatPrice(tax) }}</span>
              </div>
              <div class="border-t pt-2">
                <div class="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>${{ formatPrice(totalAmount) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
        <div class="text-center">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
          <p class="text-gray-600 mb-6">Your enrollment has been confirmed. You can now access the course.</p>
          <button 
            @click="closeSuccessModal"
            class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaymentsCard',
  props: {
    courseId: {
      type: String,
      default: 'html-course'
    }
  },
  data() {
    return {
      selectedPaymentMethod: 'card',
      isProcessing: false,
      showSuccessModal: false,
      discountCode: '',
      discount: 0,
      tax: 0,
      form: {
        email: '',
        cardNumber: '',
        expiry: '',
        cvc: '',
        cardholderName: '',
        country: 'Cambodia'
      },
      billingAddress: {
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        state: '',
        postalCode: ''
      },
      courseInfo: {
        icon: 'HTML',
        title: 'Learn HTML',
        description: 'Complete HTML course',
        price: 272000
      }
    }
  },
  computed: {
    totalAmount() {
      return this.courseInfo.price - this.discount + this.tax;
    }
  },
  methods: {
    selectPayment(method) {
      this.selectedPaymentMethod = method;
      console.log('Selected payment method:', method);
    },
    
    formatCardNumber() {
      let value = this.form.cardNumber.replace(/\s/g, '').replace(/[^0-9]/gi, '');
      let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
      if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
      this.form.cardNumber = formattedValue;
    },
    
    formatExpiry() {
      let value = this.form.expiry.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      this.form.expiry = value;
    },
    
    formatPrice(amount) {
      return amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    
    applyDiscount() {
      if (this.discountCode.toLowerCase() === 'save10') {
        this.discount = this.courseInfo.price * 0.1;
        this.$emit('discount-applied', { code: this.discountCode, amount: this.discount });
      } else if (this.discountCode) {
        alert('Invalid discount code');
      }
    },
    
    async processPayment() {
      this.isProcessing = true;
      
      try {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const paymentData = {
          method: this.selectedPaymentMethod,
          courseId: this.courseId,
          amount: this.totalAmount,
          form: this.form,
          billingAddress: this.billingAddress
        };
        
        // Emit payment success event
        this.$emit('payment-success', paymentData);
        
        this.showSuccessModal = true;
      } catch (error) {
        console.error('Payment failed:', error);
        this.$emit('payment-error', error);
      } finally {
        this.isProcessing = false;
      }
    },
    
    closeSuccessModal() {
      this.showSuccessModal = false;
      this.$emit('payment-completed');
    },
    
    handleSubmit() {
      this.processPayment();
    }
  }
}
</script>

<style scoped>
.payment-option {
  transition: all 0.2s ease;
}

.payment-option:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>