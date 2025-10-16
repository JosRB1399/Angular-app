import { Component, OnInit, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  // 🔍 Variables de búsqueda y filtros
  searchTerm: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;

  // 🌙 Modo oscuro
  isDarkMode: boolean = false;

  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    // Cargar modo oscuro desde LocalStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.isDarkMode = savedTheme === 'dark';
    } else {
      // Detectar preferencia del sistema
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    this.updateTheme();
  }

  // Cambiar tema claro/oscuro
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.updateTheme();
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  private updateTheme() {
    if (this.isDarkMode) {
      this.renderer.addClass(document.body, 'dark-mode');
    } else {
      this.renderer.removeClass(document.body, 'dark-mode');
    }
  }

  // 🛍️ Lista de productos (asegúrate de que las imágenes estén en /assets)
  products = [
    {
      name: 'Altavoz Bluetooth JBL Go 3',
      price: 190,
      description: 'Pequeño pero potente 🎶. Resistente al agua y con gran sonido para acompañarte a donde vayas.',
      image: 'assets/altavoz-bluetooth-jbl.png'
    },
    {
      name: 'Auriculares Sony WH-CH720N',
      price: 320,
      description: 'Sumérgete en la música 🎧 con cancelación de ruido y hasta 35 horas de batería continua.',
      image: 'assets/auriculares-sony.png'
    },
    {
      name: 'Cámara Canon EOS 4000D 18MP',
      price: 2650,
      description: 'Captura momentos increíbles 📸 con su sensor de 18MP y conectividad Wi-Fi para compartir al instante.',
      image: 'assets/camara-canon.png'
    },
    {
      name: 'Consola PlayStation 5',
      price: 2900,
      description: 'Vive la nueva generación 🎮 con gráficos 4K, mando DualSense y experiencias inmersivas.',
      image: 'assets/consola-playstation-5.png'
    },
    {
      name: 'Impresora HP DeskJet 4155e',
      price: 485,
      description: 'Ideal para el hogar 🖨️. Imprime, escanea y copia desde tu celular o laptop fácilmente.',
      image: 'assets/impresora-hp.png'
    },
    {
      name: 'Laptop Gamer Acer Nitro 5',
      price: 4200,
      description: 'Rendimiento extremo 💻. Procesador Ryzen 5 5600H, Nvidia GeForce RTX 3060 y pantalla 144Hz para gamers exigentes.',
      image: 'assets/laptop-gamers.png'
    },
    {
      name: 'Monitor Samsung 24” Curvo',
      price: 520,
      description: 'Sumérgete en tus juegos o trabajo 🌈 con su diseño curvo Full HD y tecnología FreeSync.',
      image: 'assets/monitor-samsung.png'
    },
    {
      name: 'Mouse Inalámbrico Logitech M185',
      price: 75,
      description: 'Ligero, preciso y cómodo 🖱️. Ideal para oficina o estudio con batería de larga duración.',
      image: 'assets/mouse-inalambrico.png'
    },
    {
      name: 'Router TP-Link Archer AX10 Wi-Fi 6',
      price: 390,
      description: 'Velocidad y cobertura superiores 🌐 con tecnología Wi-Fi 6 para múltiples dispositivos.',
      image: 'assets/router-ax10.png'
    },
    {
      name: 'Smartphone Samsung Galaxy A34 5G',
      price: 1375,
      description: 'Pantalla AMOLED 120Hz, 5G ultrarrápido y cámara triple de 48MP 📱 para fotos espectaculares.',
      image: 'assets/smartphone-samsung-a34.png'
    },
    {
      name: 'Tablet Lenovo Tab M10 HD',
      price: 950,
      description: 'Pantalla de 10.1” y sonido envolvente 🎬. Perfecta para entretenimiento o estudio.',
      image: 'assets/tablet-lenovo.png'
    },
    {
      name: 'Teclado Mecánico Redragon Kumara RGB',
      price: 245,
      description: 'Teclado mecánico gamer 💡 con switches Blue y retroiluminación RGB personalizable.',
      image: 'assets/teclado-mecanico.png'
    }
  ];

  // 🔍 Filtro dinámico (nombre + rango de precios)
  get filteredProducts() {
    return this.products.filter(p => {
      const nameMatch = p.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const minMatch = this.minPrice !== null ? p.price >= this.minPrice : true;
      const maxMatch = this.maxPrice !== null ? p.price <= this.maxPrice : true;
      return nameMatch && minMatch && maxMatch;
    });
  }

  // 🧩 Imagen alternativa si ocurre un error (placeholder)
  onImageError(event: Event) {
    (event.target as HTMLImageElement).src = 'assets/placeholder.png';
  }

  // 🛒 Simulación de agregar al carrito
  addToCart(product: any) {
    console.log(`✅ ${product.name} agregado al carrito`);
    alert(`🛒 ${product.name} fue agregado al carrito`);
  }
}
