 const product =[
    {name : 'samsung s8',brand : "samsung",price :50000},
    {name : 'iphone 17',brand : "apple",price :200000},
    {name : 'samsung s9',brand : "samsung",price :56000}
 ]

 const newData={
    name : '16 pro max',brand : "apple",price :156000
 }

 const newarr=[... product,newData];

const remainPrd = product.filter(p=>p.brand!== 'samsung')




 console.log(remainPrd);