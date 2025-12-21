// 'use client'

// import { useState } from 'react'
// import { Card } from '@/components/ui/Card'
// import { Button } from '@/components/ui/Button'
// import { Input } from '@/components/ui/Input'
// import toast from 'react-hot-toast'

// const donationAmounts = [10, 25, 50, 100, 250, 500]

// export default function DonatePage() {
//   const [customAmount, setCustomAmount] = useState('')
//   const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
//   const [isProcessing, setIsProcessing] = useState(false)

//   const handleDonation = async (amount: number) => {
//     setIsProcessing(true)
//     try {
//       // Implement donation payment integration here
//       await new Promise(resolve => setTimeout(resolve, 1500))
//       toast.success(\`Thank you for your donation of $\${amount}!\`)
//       setCustomAmount('')
//       setSelectedAmount(null)
//     } catch (error) {
//       toast.error('Donation failed. Please try again.')
//     } finally {
//       setIsProcessing(false)
//     }
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     const amount = selectedAmount || parseFloat(customAmount)
//     if (amount && amount > 0) {
//       handleDonation(amount)
//     }
//   }

//   return (
//     <div className="max-w-2xl mx-auto">
//       {/* Hero Section */}
//       <div className="text-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-900">Make a Donation</h1>
//         <p className="text-gray-600 mt-2">
//           Your contribution helps us organize more events and support our community
//         </p>
//       </div>

//       <Card className="p-6">
//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Quick Select Amounts */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Select Amount</h3>
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//               {donationAmounts.map((amount) => (
//                 <Button
//                   key={amount}
//                   type="button"
//                   variant={selectedAmount === amount ? 'primary' : 'outline'}
//                   onClick={() => {
//                     setSelectedAmount(amount)
//                     setCustomAmount('')
//                   }}
//                 >
//                   ${amount}
//                 </Button>
//               ))}
//             </div>
//           </div>

//           {/* Custom Amount */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Custom Amount</h3>
//             <Input
//               type="number"
//               placeholder="Enter custom amount"
//               value={customAmount}
//               onChange={(e) => {
//                 setCustomAmount(e.target.value)
//                 setSelectedAmount(null)
//               }}
//               min="1"
//               step="0.01"
//             />
//           </div>

//           {/* Donation Info */}
//           <div className="bg-blue-50 p-4 rounded-lg">
//             <h4 className="font-semibold text-blue-800 mb-2">Where does your money go?</h4>
//             <ul className="text-blue-700 space-y-1">
//               <li>• Event organization and planning</li>
//               <li> Community outreach programs</li>
//               <li> Platform maintenance and development</li>
//               <li> Supporting local initiatives</li>
//             </ul>
//           </div>

//           {/* Submit Button */}
//           <Button
//             type="submit"
//             className="w-full"
//             disabled={isProcessing || (!selectedAmount && (!customAmount || parseFloat(customAmount) <= 0))}
//           >
//             {isProcessing ? 'Processing...' : 'Donate Now'}
//           </Button>

//           <p className="text-center text-sm text-gray-500">
//             All donations are secure and processed via our trusted payment partner
//           </p>
//         </form>
//       </Card>

//       {/* Stats */}
//       <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Card className="text-center">
//           <div className="text-2xl font-bold text-primary-600">$50,000+</div>
//           <div className="text-gray-600">Total Raised</div>
//         </Card>
//         <Card className="text-center">
//           <div className="text-2xl font-bold text-primary-600">500+</div>
//           <div className="text-gray-600">Donors</div>
//         </Card>
//         <Card className="text-center">
//           <div className="text-2xl font-bold text-primary-600">20+</div>
//           <div className="text-gray-600">Projects Funded</div>
//         </Card>
//       </div>
//     </div>
//   )
// }
