import './Card.css';

const Card = ({
  children,
  className = '',
  padding = 'md',
  hoverable = false,
  onClick,
  ...props
}) => {
  const cardClass = [
    'card',
    `card-padding-${padding}`,
    hoverable ? 'card-hoverable' : '',
    onClick ? 'card-clickable' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

export default Card;
