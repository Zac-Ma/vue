<template>
  <div class="company-description">
    <p>{{ description }}</p>
  </div>
</template>

<script>
export default {
  name: "CompanyDescription",
  props: {
    description: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
.company-description {
  margin-top: 20px;
  font-size: 16px;
  color: #555;
  line-height: 1.6;
}
</style>
