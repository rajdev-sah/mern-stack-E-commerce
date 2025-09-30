import { Loading, ProductSection } from "@/components"
import http from "@/http"
import {  CategoryBrandData, ProductData } from "@/library/interfaces"
import { useEffect, useState } from "react"
import { data, useParams } from "react-router-dom"

export const Brand: React.FC= () => {
    const [brand, setBrand] = useState<CategoryBrandData|null>(null)
    const[products, setProducts] = useState<ProductData[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    const params = useParams()

    useEffect(() => {
        Promise.all([
              http.get(`/categories/${params.id}`),   
              http.get(`/categories/${params.id}/products`),
        ])
        .then(([{data: cData}, {data: PData}]) => {
            setBrand(cData)
            setProducts(PData)
        })
        .catch(() => {})
        .finally(() => setLoading(false))
        
    }, [params.id])

      return  loading ? <Loading/> :<>
       <ProductSection title={brand?.name || ''}products={products} sm />
    </>
}