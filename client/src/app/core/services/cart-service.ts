import { effect, Injectable, signal, computed } from "@angular/core";
import { Product } from "../../models/product";

export interface CartItem {
    product: Product;
    quantity: number;
}

const STORAGE_KEY = 'cart'

@Injectable({ providedIn: 'root'})
export class CartService {
    private items = signal<CartItem[]>(this.load())

    readonly cartItems = this.items.asReadonly();
    readonly itemCount = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
    readonly total = computed(() => this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0));

    constructor() {
        effect(() => {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items()))
            } catch {}
        })
    }

    private load(): CartItem[] {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
        } catch {
            return [];
        }
    }

    add(product: Product, quantity=1) {
        this.items.update(items => {
            const existing = items.find(i => i.product.id === product.id)
            if (!existing) {
                return [...items, { product, quantity: Math.min(quantity, product.stock)}]
            }
            return items.map(i => 
                i.product.id === product.id ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock)} : i
            )
        })
    }

    updateQuantity(productId: number, quantity: number) {
        if (quantity < 1) {
            this.remove(productId)
            return
        }
        this.items.update(items => items.map(i =>
            i.product.id === productId ? { ...i, quantity: Math.min(quantity, i.product.stock)} : i
        ))
    }

    remove(productId: number) {
        this.items.update(items => items.filter(i => i.product.id !== productId))
    }

    clear() {
        this.items.set([])
    }
}