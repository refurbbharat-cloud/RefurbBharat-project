import jabraProducts from "./jabra";
import polyProducts from "./poly";
import sennheiserProducts from "./sennheiser"
import gbhProducts from "./gbh";

const brandDatasets =[
  gbhProducts,
  jabraProducts,
  polyProducts,
  sennheiserProducts,
];

const allProducts =[];

const maxlength = Math.max(
  ...brandDatasets.map((brand) => brand.length)
);

for (let i=0; i<=maxlength; i++) {
  brandDatasets.forEach(element => {
    if(element[i]){
      allProducts.push(element[i])
    }
  });
}

export default allProducts;