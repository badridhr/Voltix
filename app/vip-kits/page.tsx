"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Package, Zap, Crown, Rocket, Check, CreditCard, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"

const vipKits = [
  {
    id: "starter",
    name: "Starter Kit",
    price: 5,
    icon: Package,
    color: "from-blue-500 to-cyan-500",
    popular: false,
    features: ["2,000 Wood", "2,000 Stone", "1,000 Metal Fragments", "Basic Tools Set", "10 Bandages", "5 Syringes"],
  },
  {
    id: "advanced",
    name: "Advanced Kit",
    price: 15,
    icon: Zap,
    color: "from-purple-500 to-pink-500",
    popular: true,
    features: [
      "5,000 Wood",
      "5,000 Stone",
      "3,000 Metal Fragments",
      "Advanced Tools Set",
      "Full Armor Set",
      "Assault Rifle + Ammo",
      "20 Bandages",
      "15 Syringes",
      "Building Plan",
    ],
  },
  {
    id: "elite",
    name: "Elite Kit",
    price: 30,
    icon: Crown,
    color: "from-orange-500 to-red-500",
    popular: false,
    features: [
      "10,000 Wood",
      "10,000 Stone",
      "7,000 Metal Fragments",
      "2,000 High Quality Metal",
      "Elite Tools Set",
      "Full Metal Armor",
      "AK-47 + 500 Ammo",
      "C4 x2",
      "50 Bandages",
      "30 Syringes",
      "Building Plan",
      "Furnace",
    ],
  },
  {
    id: "ultimate",
    name: "Ultimate Kit",
    price: 50,
    icon: Rocket,
    color: "from-yellow-500 to-amber-500",
    popular: false,
    features: [
      "20,000 Wood",
      "20,000 Stone",
      "15,000 Metal Fragments",
      "5,000 High Quality Metal",
      "Ultimate Tools Set",
      "Full Heavy Armor",
      "AK-47 + 1000 Ammo",
      "Bolt Action Rifle + Ammo",
      "C4 x5",
      "Rocket Launcher + 3 Rockets",
      "100 Bandages",
      "50 Syringes",
      "Building Plan",
      "Large Furnace",
      "Auto Turret",
    ],
  },
]

const paymentMethods = [
  { name: "PayPal", logo: "💳", available: true },
  { name: "Wise", logo: "💰", available: true },
  { name: "RedotPay", logo: "🔴", available: true },
]

export default function VIPKitsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedKit, setSelectedKit] = useState<string | null>(null)
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null)

  const handlePurchase = (kitId: string) => {
    setSelectedKit(kitId)
    // Scroll to payment section
    document.getElementById("payment-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleCheckout = () => {
    if (!selectedKit || !selectedPayment) {
      alert("Please select a kit and payment method")
      return
    }

    const kit = vipKits.find((k) => k.id === selectedKit)

    // Here you would integrate with actual payment APIs
    alert(
      `Processing ${kit?.name} purchase via ${selectedPayment}...\n\nThis is a demo. In production, this would redirect to the payment gateway.`,
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />

        <div className="container relative z-10 mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="mb-4 text-5xl font-black text-foreground md:text-6xl lg:text-7xl">
              VIP <span className="text-primary">KITS</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Support the server and get exclusive in-game advantages. Choose your kit and dominate!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Kits Section */}
      <section ref={ref} className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {vipKits.map((kit, index) => (
              <motion.div
                key={kit.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative overflow-hidden rounded-2xl bg-card border-2 ${
                  kit.popular ? "border-primary" : "border-border"
                } p-6 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10`}
              >
                {kit.popular && (
                  <div className="absolute top-4 right-4">
                    <div className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">POPULAR</div>
                  </div>
                )}

                <div
                  className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${kit.color} text-white shadow-lg`}
                >
                  <kit.icon className="h-8 w-8" />
                </div>

                <h3 className="mb-2 text-2xl font-bold text-foreground">{kit.name}</h3>

                <div className="mb-6">
                  <span className="text-4xl font-black text-primary">${kit.price}</span>
                  <span className="text-sm text-muted-foreground"> USD</span>
                </div>

                <ul className="mb-6 space-y-2">
                  {kit.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePurchase(kit.id)}
                  className={`w-full rounded-lg bg-gradient-to-r ${kit.color} py-3 font-bold text-white shadow-lg transition-all hover:shadow-xl`}
                >
                  Select Kit
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Section */}
      <section id="payment-section" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-card border border-border p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-black text-foreground">CHECKOUT</h2>
            </div>

            {/* Selected Kit Display */}
            {selectedKit && (
              <div className="mb-8 rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground mb-2">Selected Kit:</p>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-foreground">{vipKits.find((k) => k.id === selectedKit)?.name}</p>
                  <p className="text-2xl font-black text-primary">
                    ${vipKits.find((k) => k.id === selectedKit)?.price}
                  </p>
                </div>
              </div>
            )}

            {/* Payment Methods */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-foreground mb-4">Select Payment Method</h3>
              <div className="grid gap-4 md:grid-cols-3">
                {paymentMethods.map((method) => (
                  <motion.button
                    key={method.name}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPayment(method.name)}
                    className={`rounded-lg border-2 p-4 transition-all ${
                      selectedPayment === method.name
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="text-4xl mb-2">{method.logo}</div>
                    <p className="font-semibold text-foreground">{method.name}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Checkout Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCheckout}
              disabled={!selectedKit || !selectedPayment}
              className={`w-full rounded-lg py-4 font-bold text-white shadow-lg transition-all ${
                selectedKit && selectedPayment
                  ? "bg-gradient-to-r from-primary to-accent hover:shadow-xl"
                  : "bg-muted cursor-not-allowed"
              }`}
            >
              {selectedKit && selectedPayment ? "Proceed to Payment" : "Select Kit and Payment Method"}
            </motion.button>

            {/* Info */}
            <div className="mt-6 rounded-lg bg-primary/10 border border-primary/20 p-4">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Note:</strong> After successful payment, your kit will be
                automatically delivered in-game within 5 minutes. Make sure you're online to receive it!
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
