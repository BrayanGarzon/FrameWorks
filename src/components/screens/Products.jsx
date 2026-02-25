import ProductCard from "../products/ProductCard";

export default function Productos() {
    return(
        <div className="p-12">
            <h1 className="text-3xl font-bold mb-6">Productos</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ProductCard name="Curso React Pro" price={49}/>
                <ProductCard name="Curso Js" price={29}/>
                <ProductCard name="Curso Python" price={39}/>
                <ProductCard name="Curso Java" price={119}/>
                <ProductCard name="Curso Kaly" price={69}/>
            </div>

        </div>


    );
}
