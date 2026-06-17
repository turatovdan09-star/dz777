import {
  HeartFilled,
  HeartOutlined,
  ShoppingCartOutlined,
  TagsOutlined,
} from "@ant-design/icons";
import { Button, Descriptions, Image, Modal, Space, Typography } from "antd";
import { getProduct } from "../store/products-store";

const getProductImage = (product) => product?.image || product?.images?.[0];
const getProductTitle = (product) => product?.title || product?.name || "Товар";

export const ProductDetailsModal = ({
  product,
  open,
  onClose,
  onToggleFavorite,
  onAddToBasket,
  isFavoritePending = false,
  isBasketPending = false,
}) => {
  const productDetails = getProduct(product);

  if (!productDetails) return null;

  const title = getProductTitle(productDetails);
  const image = getProductImage(productDetails);
  const price = productDetails.price
    ? `${productDetails.price} $`
    : "Цена не указана";
  const category =
    productDetails.category?.name ||
    productDetails.category ||
    productDetails.brand ||
    "Не указана";
  const stock = productDetails.stock ?? productDetails.quantity ?? "Не указано";
  const rating = productDetails.rating ?? productDetails.rate;
  const isFavorite = Boolean(productDetails.isFavorite || product?.isFavorite);

  return (
    <Modal
      centered
      className="product-details-modal"
      footer={null}
      open={open}
      title={null}
      width={840}
      onCancel={onClose}
    >
      <div className="product-details">
        <div className="product-details-media">
          {image ? (
            <Image alt={title} preview={false} src={image} />
          ) : (
            <div className="product-details-empty-image">
              <TagsOutlined />
            </div>
          )}
        </div>

        <div className="product-details-content">
          <Space direction="vertical" size={18} className="product-details-stack">
            <div>
              <Typography.Text className="product-details-kicker">
                {category}
              </Typography.Text>
              <Typography.Title level={2} className="product-details-title">
                {title}
              </Typography.Title>
              <Typography.Title level={3} className="product-details-price">
                {price}
              </Typography.Title>
            </div>

            <Typography.Paragraph className="product-details-description">
              {productDetails.description || "Описание пока не указано."}
            </Typography.Paragraph>

            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="Категория">{category}</Descriptions.Item>
              <Descriptions.Item label="В наличии">{stock}</Descriptions.Item>
              {rating !== undefined && (
                <Descriptions.Item label="Рейтинг">{rating}</Descriptions.Item>
              )}
              {productDetails.id || productDetails._id ? (
                <Descriptions.Item label="Артикул">
                  {productDetails.id || productDetails._id}
                </Descriptions.Item>
              ) : null}
            </Descriptions>

            <Space wrap size={12} className="product-details-actions">
              {onToggleFavorite && (
                <Button
                  danger={isFavorite}
                  icon={isFavorite ? <HeartFilled /> : <HeartOutlined />}
                  loading={isFavoritePending}
                  size="large"
                  type={isFavorite ? "primary" : "default"}
                  onClick={() => onToggleFavorite(product)}
                >
                  {isFavorite ? "Убрать из избранного" : "В избранное"}
                </Button>
              )}

              {onAddToBasket && (
                <Button
                  icon={<ShoppingCartOutlined />}
                  loading={isBasketPending}
                  size="large"
                  type="primary"
                  onClick={() => onAddToBasket(product)}
                >
                  В корзину
                </Button>
              )}
            </Space>
          </Space>
        </div>
      </div>
    </Modal>
  );
};
