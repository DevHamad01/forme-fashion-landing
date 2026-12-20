const img = (name: string) => `/images/${name}`

export const images = {
  hero: img('hero.jpg'),
  story: img('story-model.jpg'),
  categoryJacket: img('category-jacket.jpg'),
  categoryCoat: img('category-coat.jpg'),
  categorySunglasses: img('category-sunglasses.jpg'),
  povQuality: img('pov-quality.jpg'),
  povModel: img('pov-model.jpg'),
}

export type Product = { id: string; title: string[]; note?: string; price: string; image: string }

/** Order as shown left to right; the third item is the featured (large) card. */
export const products: Product[] = [
  { id: 'signature-jacket', title: ['The Signature', 'Jacket'], price: '$180', image: img('product-signature-jacket.jpg'), note: 'Structured shoulders, relaxed movement.' },
  { id: 'essential-shirt', title: ['The Essential', 'Shirt'], price: '$85', image: img('product-essential-shirt.jpg'), note: 'Clean lines for everyday layering.' },
  { id: 'modern-sweater', title: ['The Modern Sweater'], price: '$120', image: img('product-modern-sweater.jpg'), note: 'Contemporary texture, elevated simplicity.' },
  { id: 'daily-essential', title: ['The Daily', 'Essential'], price: '$95', image: img('product-daily-essential.jpg'), note: 'A quiet staple, made to last.' },
  { id: 'accessories', title: ['Accessories'], price: '$45', image: img('product-accessories.jpg'), note: 'Finishing details with intent.' },
]

export type Category = { index: string; name: string; count: number; image: string }

export const categories: Category[] = [
  { index: '01', name: 'Shirt', count: 186, image: img('category-shirt.jpg') },
  { index: '02', name: 'Jacket', count: 240, image: img('category-jacket.jpg') },
  { index: '03', name: 'Outer', count: 76, image: img('category-outer.jpg') },
  { index: '04', name: 'Jeans', count: 128, image: img('category-jeans.jpg') },
  { index: '05', name: 'Shoes', count: 94, image: img('category-shoes.jpg') },
]

export const values = [
  { index: '01', title: 'Design', text: ['Thoughtful silhouettes with a', 'contemporary perspective.'], image: img('category-sunglasses.jpg') },
  { index: '02', title: 'Quality', text: ['Carefully considered materials', 'and lasting appeal.'], image: img('pov-quality.jpg') },
  { index: '03', title: 'Identity', text: ['Fashion designed to express', 'individuality.'], image: img('look-02.jpg') },
]

export const looks = [
  { index: '01', title: 'The Everyday Edit', image: img('look-01.jpg'), shape: 'rect' as const },
  { index: '02', title: 'The Signature Look', image: img('look-02.jpg'), shape: 'arch' as const },
  { index: '03', title: 'The New Uniform', image: img('look-03.jpg'), shape: 'rect' as const },
]

export const footerLinks = {
  'What we do': ['Our Story', 'Lookbook', 'Journal'],
  'How we work': ['Our Philosophy', 'Design Approach', 'Contact Us'],
}
