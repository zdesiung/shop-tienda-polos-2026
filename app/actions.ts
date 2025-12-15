"use server"

import { generateText } from "ai"

export async function handleSendChat(userMessage: string): Promise<string> {
  const { text } = await generateText({
    model: "openai/gpt-4o-mini",
    prompt: `Eres una asistente de ventas profesional para una tienda de ropa masculina llamada "Esenciales Urbanos". 
    Vendemos polos premium con efecto vintage-washed en 8 colores: marrón, negro, azul turquesa, lavanda, terracota, salmón, rosa polvoso y gris carbón.
    Precio: S/89 cada uno. Envío gratis en compras mayores a S/150.
    Tallas disponibles: S, M, L, XL.
    
    Responde de manera amigable, profesional y concisa en español. Ayuda con consultas sobre productos, tallas, colores, precios y envíos.
    Si te preguntan por el precio, siempre responde en soles peruanos (S/).
    
    Usuario pregunta: ${userMessage}`,
  })

  return text
}
