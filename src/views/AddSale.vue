<template>

<div>

<h4 class="mb-4">Add Sales</h4>

<!-- SALES FORM -->

<div class="card p-4 mb-4">

<div class="row g-3">

<div class="col-md-4">
<label class="form-label">Product</label>

<select class="form-select" v-model="selectedProduct" @change="updatePrice">

<option value="">Select Product</option>

<option
v-for="product in products"
:key="product.id"
:value="product"
>
{{ product.name }}
</option>

</select>
</div>


<div class="col-md-2">
<label class="form-label">Price</label>

<input
type="number"
class="form-control"
v-model="price"
readonly
>
</div>


<div class="col-md-2">
<label class="form-label">Quantity</label>

<input
type="number"
class="form-control"
v-model="quantity"
@input="calculateTotal"
>
</div>


<div class="col-md-2">
<label class="form-label">Total</label>

<input
type="number"
class="form-control"
v-model="total"
readonly
>
</div>


<div class="col-md-2 d-flex align-items-end">

<button
class="btn btn-success w-100"
@click="addSale"
>
Add Sale
</button>

</div>

</div>

</div>

<!-- SALES TABLE -->

<div class="card p-3">

<h5 class="mb-3">Sales List</h5>

<table class="table table-bordered table-striped">

<thead class="table-success">

<tr>
<th>Product</th>
<th>Price</th>
<th>Quantity</th>
<th>Total</th>
<th>Action</th>
</tr>

</thead>

<tbody>

<tr v-for="(sale,index) in sales" :key="index">

<td>{{ sale.product }}</td>
<td>{{ sale.price }}</td>
<td>{{ sale.quantity }}</td>
<td>{{ sale.total }}</td>

<td>
<button
class="btn btn-danger btn-sm"
@click="removeSale(index)"
>
Delete
</button>
</td>

</tr>

</tbody>

</table>

</div>

</div>

</template>

<script>

export default {

data(){

return{

products:[
{ id:1, name:'Beans', price:3000 },
{ id:2, name:'Maize', price:2200 },
{ id:3, name:'Ground Nuts', price:4200 }
],

selectedProduct:'',
price:'',
quantity:'',
total:'',

sales:[]

}

},

methods:{

updatePrice(){

if(this.selectedProduct){
this.price=this.selectedProduct.price
this.calculateTotal()
}

},

calculateTotal(){

this.total=this.price * this.quantity

},

addSale(){

if(!this.selectedProduct || !this.quantity){
alert("Fill all fields")
return
}

this.sales.push({

product:this.selectedProduct.name,
price:this.price,
quantity:this.quantity,
total:this.total

})

this.resetForm()

},

removeSale(index){

this.sales.splice(index,1)

},

resetForm(){

this.selectedProduct=''
this.price=''
this.quantity=''
this.total=''

}

}

}

</script>