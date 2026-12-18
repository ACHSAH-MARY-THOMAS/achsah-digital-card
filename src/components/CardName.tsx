import { profile } from '../config/profile'

export function CardName({ as: Tag, className }: { as: 'h1' | 'h2'; className: string }) {
  return (
    <Tag className={`leading-none font-extrabold tracking-tight whitespace-nowrap ${className}`}>
      {profile.firstName}{' '}
      <span className="text-azure">
        {profile.middleName} {profile.lastName}
      </span>
    </Tag>
  )
}
