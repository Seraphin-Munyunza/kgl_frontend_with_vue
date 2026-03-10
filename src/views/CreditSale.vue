<template>

<div class="d-flex justify-content-center">

<div class="card p-4 mt-4 w-50">

<h4 class="mb-4 text-center">Add Credit Sale</h4>

<form>

<div class="mb-3">
<label class="form-label">Customer Name</label>
<input type="text" class="form-control" v-model="customer">
</div>

<div class="mb-3">
<label class="form-label">Phone Number</label>
<input type="text" class="form-control" v-model="phone">
</div>

<div class="mb-3">
<label class="form-label">Product</label>

<select class="form-select" v-model="product">
<option value="">Select Product</option>
<option v-for="p in products" :key="p.id" :value="p">
{{ p.name }}
</option>
</select>

</div>

<div class="mb-3">
<label class="form-label">Quantity</label>
<input type="number" class="form-control" v-model="quantity" @input="calculateTotal">
</div>

<div class="mb-3">
<label class="form-label">Total Amount</label>
<input type="number" class="form-control" v-model="total" readonly>
</div>

<div class="text-center">

<button
class="btn btn-success"
type="button"
@click="addCreditSale"
>
Save Credit Sale
</button>

</div>

</form>

</div>

</div>

</template>

<script>

export default{

data(){

return{

customer:'',
phone:'',
product:'',
quantity:'',
total:'',

products:[
{id:1,name:'Beans',price:3000},
{id:2,name:'Maize',price:2200},
{id:3,name:'Ground Nuts',price:4200}
]

}

},

methods:{

calculateTotal(){

if(this.product){
this.total=this.product.price*this.quantity
}

},

addCreditSale(){

alert("Credit sale recorded")

this.customer=''
this.phone=''
this.product=''
this.quantity=''
this.total=''

}

}

}

</script>