<template>
  <div>
    <div id="page-wrap">
      <h1>Shopping Cart</h1>
      <ItemCart
        v-for="item in cartItems"
        :key="item._id"
        :dataCartItems="item"
        @remove-item="removeFromCart"
      />

      <h3 id="total-price">Total: Rp {{ totalPrice }}</h3>
      <button id="checkout-button">Checkout</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import ItemCart from "../../components/itemCart.vue";

export default {
  components: {
    ItemCart,
  },
  data() {
    return {
      cartItems: [],
    };
  },
  computed: {
    totalPrice() {
      return (this.cartItems || []).reduce(
        (sum, item) => sum + Number(item.price),
        0,
      );
    },
  },
  methods: {
    async removeFromCart(product) {
      try {
        await axios.delete(
          `http://localhost:8000/api/orders/delete/user/1/product/${product}`,
        );
        this.cartItems = this.cartItems.filter((item) => item.code !== product);
      } catch (error) {
        console.error("Error removing item:", error);
      }
    },
  },
  async created() {
    try {
      const result = await axios.get("http://localhost:8000/api/orders/user/1");

      // ambil semua product dari semua order
      this.cartItems = result.data.flatMap((order) => order.product);
    } catch (error) {
      console.error("Error fetching cart:", error);
      this.cartItems = [];
    }
  },
};
</script>

<style scoped>
h1 {
  border-bottom: 1px solid #41b883;
  margin: 0;
  margin-top: 16px;
  padding: 16px;
}
#total-price {
  padding: 16px;
  text-align: right;
}
#checkout-button {
  width: 100%;
}
</style>
