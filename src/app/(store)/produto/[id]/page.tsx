import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductTabs } from "@/components/product/ProductTabs";
import { ShippingCalculator } from "@/components/product/ShippingCalculator";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";
import { card, productPage, shop, store, whatsappMessages } from "@/data/store";
import { categoryHref, getProduct, relatedProducts } from "@/lib/catalog";
import { brl, currentPrice, discountPercent, installmentValue, pixPrice } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).id);
  if (!product) return {};
  return { title: product.name };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).id);
  if (!product) notFound();
  const price = currentPrice(product);
  const off = discountPercent(product);

  return (
    <div className="container-page">
      <nav aria-label={shop.crumbShop} className="flex flex-wrap gap-2 pt-6 text-[13px] font-semibold text-muted">
        <Link href="/" className="hover:text-brand">{shop.crumbHome}</Link><span>/</span>
        <Link href={categoryHref(product.category)} className="hover:text-brand">{product.category}</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="grid items-start gap-6 pb-4 pt-5 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <ProductGallery key={product.id} product={product} />
        <div className="min-w-0">
          <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-brand">{product.brand}</span>
          <h1 className="display mb-3.5 mt-3 text-[38px] lg:text-[clamp(40px,3.6vw,58px)]">{product.name}</h1>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-muted">
            <span className={`inline-flex items-center gap-1.5 font-bold ${product.soldOut ? "text-danger" : "text-brand"}`}><i className="size-2 rounded-full bg-current shadow-[0_0_10px_currentColor]" />{product.soldOut ? productPage.soldOut : productPage.inStock}</span>
            <span>{productPage.original}</span>
          </p>

          <div className="my-5 rounded-[18px] border border-line2 bg-card p-5">
            {product.salePrice && (
              <p className="flex items-center gap-2"><s className="text-[15px] text-faint">{brl(product.price)}</s><span className="label-caps rounded-md bg-danger px-2 py-1 text-xs text-ink">-{off}%</span></p>
            )}
            <p className="display my-1.5 text-[46px] md:text-[58px]">{brl(price)}</p>
            <p className="flex flex-wrap items-center gap-2 text-base font-bold text-brand"><Icon name="pix" />{card.pix(brl(pixPrice(price)))} <span className="font-medium text-muted">{productPage.pixNote}</span></p>
            <p className="mt-1.5 text-sm text-muted">{productPage.installments(store.payment.installments, brl(installmentValue(price)))}</p>
          </div>

          <ProductPurchase key={product.id} product={product} />
          <ShippingCalculator key={`cep-${product.id}`} />

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
            {productPage.trust.map((t) => {
              const content = (<><Icon name={t.icon} className="size-5 text-brand" />{t.text}</>);
              const style = "flex h-full items-center gap-2.5 rounded-xl bg-card p-3 text-[13px] font-semibold leading-tight text-[#cad7ce]";
              return (
                <li key={t.text}>
                  {t.icon === "wa" ? <a href={whatsappUrl(whatsappMessages.help(product.name))} target="_blank" rel="noopener noreferrer" className={`${style} hover:text-brand`}>{content}</a> : <div className={style}>{content}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ProductTabs key={product.id} product={product} />

      <section className="pt-14 md:pt-[90px]">
        <SectionHeading kicker={productPage.related.kicker} title={productPage.related.title} highlight={productPage.related.highlight} />
        <ul className="grid grid-cols-2 gap-2.5 md:gap-[18px] lg:grid-cols-4">
          {relatedProducts(product).map((p) => <li key={p.id} className="flex min-w-0"><ProductCard product={p} className="w-full" /></li>)}
        </ul>
      </section>
    </div>
  );
}
