import styles from '@/components/business/showcase.module.css'
import { ItemPhoto } from '@/components/business/item-photo'
import { money } from '@/components/business/money'
import { ProductPreview } from '@/components/shared/product-preview'
import { balance, catalogue, screens } from './stock'
import ui from './items.module.css'

export function Items() {
  return (
    <div className={styles.scene + ' ' + ui.scene}>
      <div className={styles.preview}>
        <ProductPreview
          product="Trade"
          business="Lake Road Stationers"
          {...screens.items}
        >
          <table className={ui.items} aria-label="Available stock by location">
            <thead>
              <tr>
                <th scope="col">Items</th>
                <th scope="col">Shop</th>
                <th scope="col">Godown</th>
                <th scope="col">Available</th>
              </tr>
            </thead>
            <tbody>
              {catalogue.map((item) => {
                const shop = balance(item, 'Shop')
                const godown = balance(item, 'Godown')
                return (
                  <tr key={item.code}>
                    <th scope="row">
                      <div className={ui.item}>
                        <ItemPhoto item={item} />
                        <div>
                          {item.name}
                          <small>
                            {item.code} · {money(item.price)} per piece
                          </small>
                        </div>
                      </div>
                    </th>
                    <td>
                      {shop.available}
                      {shop.status === 'Low stock' && (
                        <span>{shop.status}</span>
                      )}
                    </td>
                    <td>{godown.available}</td>
                    <td>{shop.available + godown.available}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </ProductPreview>
      </div>
    </div>
  )
}
