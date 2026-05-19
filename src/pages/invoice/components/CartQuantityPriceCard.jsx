import React from 'react'

const CartQuantityPriceCard = ({item}) => {
  return (
                <tr  className="text-gray-700 dark:text-gray-300">
                  <td className="py-4 pl-2 font-medium text-gray-900 dark:text-white">{item.title}</td>
                  <td className="py-4 text-center font-mono">{item.quantity}</td>
                  <td className="py-4 text-right font-mono">${item.price.toFixed(2)}</td>
                  <td className="py-4 text-right font-semibold font-mono pr-2 text-gray-900 dark:text-white">
                    {/* Explicit Inline Line-Item Calculations Formula Output */}
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
  )
}

export default CartQuantityPriceCard