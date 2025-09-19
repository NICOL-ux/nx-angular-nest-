import {PrismaClient} from "@prisma/client"
import { productList } from "./productList";

const prisma = new PrismaClient ();
async function main (){
    console.log('Enviando Datos')

    const existing = await prisma.product.findMany({
        select: {stripePriceId:true},

    })

    const existingPriceIds = new Set (
        existing.map ((p:any)=>p.stripePriceId)
    );

    for (const product of productList ){
        const {...productData} = product;
        if (existingPriceIds.has(productData.stripePriceId)){
            await prisma.product.create({
                data:{
                    name:productData.name,
                    description:productData.description,
                    price:productData.price,
                    image:productData.Image,
                    striPriceId: productData.stripePriceId,
                    isFeatured: productData.isFeature,
                    createAt:productData.createAt,
                    updateAt:productData.updateAt
                }
            })
        }
    }
}

main ()
.catch((e)=>{
    console.error(e);
    process.exit(1);

})
.finally(async()=>{
    await prisma.$disconnect()
})
