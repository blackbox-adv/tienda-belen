import { NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const ext = file.name.split('.').pop() || 'jpg'
    const filename = `${crypto.randomBytes(16).toString('hex')}.${ext}`
    
    // Configuración para Supabase Storage
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    // Fallback: Si no hay llave de Supabase configurada, lanzar error claro en vez de intentar usar disco local en Vercel
    if (!supabaseUrl || !serviceKey) {
      console.error("Falta SUPABASE_SERVICE_ROLE_KEY en el entorno para subir imágenes.")
      return NextResponse.json({ error: 'Falta configuración de almacenamiento' }, { status: 500 })
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Subir archivo al bucket 'products' de Supabase
    const uploadRes = await fetch(`${supabaseUrl}/storage/v1/object/products/${filename}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
        'apikey': serviceKey,
        'Content-Type': file.type || 'image/jpeg',
      },
      body: buffer
    })

    if (!uploadRes.ok) {
      const errText = await uploadRes.text()
      console.error("Error subiendo a Supabase:", errText)
      return NextResponse.json({ error: 'Error de Supabase al subir archivo' }, { status: 500 })
    }

    // Retorna la URL pública directa del archivo subido
    const publicUrl = `${supabaseUrl}/storage/v1/object/public/products/${filename}`

    return NextResponse.json({ url: publicUrl, filename })
  } catch (error) {
    console.error("Error en upload:", error)
    return NextResponse.json({ error: 'Error procesando archivo' }, { status: 500 })
  }
}
