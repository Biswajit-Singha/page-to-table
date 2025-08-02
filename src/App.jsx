import React from 'react'

const App = () => {
  return (
     <div className='m-5 border border-gray-300 text-gray-400 rounded-2xl shadow-2xl'>
<div className='flex flex-col'>
          <div className='overflow-x-auto sm:mx-6 lg:mx-8 '>
               <div className='inline-block min-w-full py-2 sm:px-6 lg:px-8'>
                    <div className='overflow-hidden m-10 rounded-sm shadow-xl'>
                      <table className='min-w-full text-left text-sm font-light border-collapse border border-gray-400 text-gray-400 shadow-2xl inset-shadow-sm'>
                         <caption className='caption-top mb-4 font-secondary text-gray-400 rounded-b-2xl'>
                              Table 6.1 Moon Beverege Company be a International Company.
                         </caption>
        <thead className='text-sm border-b font-medium dark:border-neutral-500 bg-gray-100 '>
          <tr className=''>
            <th scope="col" className='px-6 py-4 border border-gray-300'>#</th>

            <th scope="col" className='px-6 py-4 border border-gray-300'>PRODUCT NAME</th>
            <th scope="col" className='px-6 py-4 border border-gray-300'>COLOR</th>
            <th scope="col" className='px-6 py-4 border border-gray-300'>CATEGORY</th>
            {/* <th scope="col" className='px-6 py-4 border border-gray-300'>ML</th>
            <th scope="col" className='px-6 py-4 border border-gray-300'>PER PCS PRICE</th>
            <th scope="col" className='px-6 py-4 border border-gray-300'>PER CS PRICE</th> */}
          </tr>
        </thead>

        <tbody className='font-gray-500'>
          <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>1</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Cocacola</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Black</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Sparklin</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>250</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>20</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>492</td> */}
          </tr>

           <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>2</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>ThumsUp</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Black</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Sparklin</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>250</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>20</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>492</td> */}
          </tr>

           <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>3</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Sprite</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>NO</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Sparklin</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>250</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>20</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>492</td> */}
          </tr>
           <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>4</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Mazza</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Orange</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Juice</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>250</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>30</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>527</td> */}
          </tr>
           <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>5</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Mazza</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Orange</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Juice</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>600</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>40</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>881</td> */}
          </tr>
          <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>6</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Prediator</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Yello</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Energy Drink</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>250</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>30</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>606</td> */}
          </tr>
           <tr className='border dark:border-neutral-500 border-gray-300 font-semibold'>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>7</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Kinley Water</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>NO</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>Steel Water</td>
               {/* <td scope="col" className='whitespace-nowrap px-6 py-4'>1000</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>20</td>
               <td scope="col" className='whitespace-nowrap px-6 py-4'>173</td> */}
          </tr>
        </tbody>
         </table>
         </div>
       </div>
     </div>
      </div>
     </div>

      
  )
}

export default App