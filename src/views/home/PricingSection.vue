<template>
  <div class="container mx-auto px-4 py-18">
    <h2 class="text-2xl font-bold text-center my-17 dark:text-white">Choose Your Plan</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <PricingCard
        title="Standard - Individual"
        features="1 User only, Additional Envelopes - Online"
        actionText="Get started"
      />
      <PricingCard
        title="Professional - Teams"
        features="1-10 Users, Additional Envelopes - Online, Signers Only"
        actionText="Get started"
        highlighted
      />
      <PricingCard
        title="Enterprise"
        actionText="Contact Sales"
      />
      <PricingCard
        title="Activate License Key(s)"
        actionText="Activate Now"
      />
    </div>
  </div>
</template>

<script setup>
import PricingCard from './PricingCard.vue'
</script>