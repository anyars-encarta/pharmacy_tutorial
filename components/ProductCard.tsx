import Image from "next/image"

const ProductCard = ({ type, count }: { type: string; count: number }) => {
  return (
    <div className='rounded-2xl odd:bg-purple-500 even:bg-yellow-400 p-4 flex-1 min-w-[130px] hover:-translate-y-2 transition-transform duration-300'>
         <div className='flex justify-between items-center'>
            <span className='text-xs text-green-600 bg-white px-2 py-1 rounded-full'>05/2025</span>
            <Image src='/more.png' alt='More' width={20} height={20} className='cursor-pointer' />
        </div>

        <h1 className='text-2xl font-semibold my-4 text-black'>{count.toLocaleString()}</h1>

        <h2 className='capitalize text-sm font-medium text-gray-100'>{type}</h2>
    </div>
  )
}

export default ProductCard