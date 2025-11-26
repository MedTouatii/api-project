import React from 'react'
import PropTypes from 'prop-types';
import Card from 'react-bootstrap/Card';

const User = ({ user }) => {
  const companyName = user.company?.name || 'Independent';
  const badgeText = user.company?.bs?.split(' ').slice(0, 2).join(' ') || 'Team player';
  return (
    <Card className="user-card">
      <Card.Img variant="top" src="https://cdn-icons-png.flaticon.com/512/219/219983.png" />
      <Card.Body className="user-card-body">
        <div className="user-card__header">
          <Card.Title>{user.name}</Card.Title>
          <span className="user-card__badge">{badgeText}</span>
        </div>
        <p className="user-card__email">{user.email}</p>
        <div className="user-card__row">
          <span>City: {user.address?.city}</span>
          <span>Phone: {user.phone}</span>
        </div>
        <div className="user-card__row">
          <span>Company: {companyName}</span>
          <span>Website: {user.website}</span>
        </div>
        <p className="user-card__caption">{user.company?.catchPhrase}</p>
      </Card.Body>
    </Card>
  )
}

export default User