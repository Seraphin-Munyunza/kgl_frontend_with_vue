<template>

<div class="d-flex justify-content-center">

<div class="card p-4 mt-4 w-50">

<h4 class="mb-4 text-center">Add Procurement</h4>

<form>

<div class="mb-3">
<label class="form-label">Product Name</label>
<input type="text" class="form-control" v-model="product">
</div>

<div class="mb-3">
<label class="form-label">Supplier</label>
<input type="text" class="form-control" v-model="supplier">
</div>

<div class="mb-3">
<label class="form-label">Quantity</label>
<input type="number" class="form-control" v-model="quantity">
</div>

<div class="mb-3">
<label class="form-label">Buying Price</label>
<input type="number" class="form-control" v-model="price">
</div>

<div class="text-center">

<button
class="btn btn-success"
type="button"
@click="addProcurement"
>
Save Procurement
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

product:'',
supplier:'',
quantity:'',
price:''

}

},

methods:{

addProcurement(){

alert("Procurement recorded")

this.product=''
this.supplier=''
this.quantity=''
this.price=''

}

}

}

</script>