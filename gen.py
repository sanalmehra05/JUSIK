import sys

def card(name, price, desc, img='https://placehold.co/400x200/fafafa/1B4D3E?text=JUSIK+DISH'):
    if isinstance(price, tuple):
        p1_label, p1_val = price[0]
        p2_label, p2_val = price[1]
        footer = f"""
                    <div class="order-card-footer split-footer">
                        <button class="btn btn-primary add-to-cart-btn sm-btn" data-name="{name.upper()} ({p1_label})" data-price="{p1_val}"> Add {p1_label} ${p1_val}</button>
                        <button class="btn btn-primary add-to-cart-btn sm-btn" data-name="{name.upper()} ({p2_label})" data-price="{p2_val}"> Add {p2_label} ${p2_val}</button>
                    </div>
"""
    else:
        footer = f"""
                    <div class="order-card-footer">
                        <span class="order-card-price">${float(price):.2f}</span>
                        <button class="btn btn-primary add-to-cart-btn" data-name="{name.upper()}" data-price="{price}">Add to Cart</button>
                    </div>
"""

    return f"""
            <div class="order-card">
                <div class="order-card-img">
                    <img src="{img}" alt="{name}">
                </div>
                <div class="order-card-body">
                    <h3 class="order-card-title">{name}</h3>
                    <p class="order-card-desc">{desc}</p>
{footer}
                </div>
            </div>
"""

def section(title, items):
    html = f"""
    <section class="order-section container" id="{title.replace(' ', '-').lower()}">
        <h2 class="order-category-title">{title}</h2>
        <div class="order-grid">
"""
    for item in items:
        html += card(*item)
    html += """
        </div>
    </section>
"""
    return html

small_bits = [
    ('Bulgogi Salad', 18, 'Green green with bulgogi topping'),
    ('Calamari Rings', 15, 'Crunchy calamari rings in tartar sauce'),
    ('Corn Cheese', 15, 'Sweet corn with melted mozzarella'),
    ('Vegie Dumpling', 11, 'Pan fried dumpling on vinaigrette'),
    ('Bowl of Chips', 9, 'French fried potato strips')
]

modern_k = [
    ('Kimchi Loaded Fries', 25, 'Kimchi spicy sauce, cheese on french fries', 'https://images.unsplash.com/photo-1580651315530-69c8e0026377?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Quesadilla', 27, 'Choice of bulgogi / spicy pork / kimchi')
]

pancake = [
    ('Grilled Okonomiyaki', 29, 'Seafood with mayo katsu sauce & fish flake'),
    ('Seafood Pancake', 25, 'Seafood, mixed vege and egg', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Kimchi Pancake', 24, 'Kimchi, mixed vege and egg')
]

kbbq = [
    ('Marinated Galbi', 99, 'Premium sliced short rib beef with bone', 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Meat of the Day', 99, "Chef's premium meat selection"),
    ('Pork Belly', 85, 'Thick sliced pork belly', 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Bulgogi Brother', 85, 'Marinated sweet bulgogi and spicy bulgogi')
]

stone_bowl_rice = [
    ('Beef Bulgogi', 25, 'Soy marinated sliced beef in vegie'),
    ('Spicy Pork', 27, 'Chili marinated sliced pork in vegie'),
    ('Spicy Seafood', 27, 'Assorted seafood in spicy sauce in vegie'),
    ('Tofu & Kim-Chi', 25, 'Taco tofu with stir fried kimchi in vegie')
]

fried_chicken = [
    ('Ultra Crispy', (('Half', 23), ('Whole', 37)), 'Classic fried chicken'),
    ('Bloody Sweet', (('Half', 24), ('Whole', 39.9)), 'Sweet & spicy gochujang sauce'),
    ('Wonder Soy', (('Half', 24), ('Whole', 39.9)), 'Garlic infused soy sauce'),
    ('Mad Chill', (('Half', 25), ('Whole', 39.9)), 'Hot hot, hot, hot and hot'),
    ('Mix + Match', 39.9, 'Your choice of 2 flavours * whole chicken')
]

classic_korean = [
    ('Spicy Sea Snail Noodles', 49, 'Sea snail, assorted vege, noodles, spicy sauce', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Cheese Bul-Dak', 34, 'Super spicy chicken covered with melted cheese', 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'),
    ('Tteok-Bokki', 25, 'Rice cake & fish cake in chili sauce'),
    ('Japche With a Lot', 34, 'Stir fried glass noodle with vegies soy'),
    ('Dubu-Kimchi', 34, 'Tofu, stir fried kimchi with pork')
]

kstew = [
    ('Spicy Beef Tripe Stew', 54, 'Beef tripe, tofu, offal, sesame seeds and vege'),
    ('Spicy Seafood Stew', 54, 'Boiling spicy seafood soup assorted egg egg')
]

drinks_alcohol = [
    ('Soju', 17, 'Distilled rice drink, 17% ABV'),
    ('Flavored Soju', 18, '14% ABV'),
    ('Makgeolli', 18, 'Korean Rice Wine, 6% ABV'),
    ('Korean Beer', 9, ''),
    ('Asahi', 9.5, 'Japanese beer'),
    ('Apple Cider', 9, '')
]

drinks_non_alcohol = [
    ('Bong Bong', 4, 'Grape drink'),
    ('Lemon Lime & Bitter', 5, ''),
    ('Assorted Soft Drink', 4, 'Coke, Coke Zero, Sprite, Fanta'),
    ('Spring Water', 3, ''),
    ('Sparkling Water', 5, '')
]

house_wine = [
    ('Red', 8, 'Cabernet Sauvignon 150ml'),
    ('White', 8, 'Sauvignon Blanc 150ml')
]

sections = [
    ('SMALL BITS', small_bits),
    ('MORDERN-K', modern_k),
    ('PAN CAKE', pancake),
    ('KOREAN BBQ SET', kbbq),
    ('STONE BOWL RICE', stone_bowl_rice),
    ('FRIED CHICKEN', fried_chicken),
    ('CLASSIC KOREAN', classic_korean),
    ('K-STEW', kstew),
    ('ALCOHOL', drinks_alcohol),
    ('NON ALCOHOL', drinks_non_alcohol),
    ('HOUSE WINE', house_wine)
]

with open('c:/Users/sanal/OneDrive/Desktop/JUSIK/order.html', 'r', encoding='utf-8') as f:
    orig = f.read()

start = orig.find('<!-- Order Menu Grid -->')
end = orig.find('<!-- Footer -->')

if start != -1 and end != -1:
    content = '<!-- Order Menu Grid -->\\n'
    for title, items in sections:
        content += section(title, items)
    
    new_html = orig[:start] + content + orig[end:]
    with open('c:/Users/sanal/OneDrive/Desktop/JUSIK/order.html', 'w', encoding='utf-8') as f:
        f.write(new_html)
    print('Successfully updated order.html')
else:
    print('Failed to find markers in order.html')
