class Project < ApplicationRecord
  belongs_to :user

  validates :title, presence: true
  validates :description, presence: true

  delegate :email, to: :user, prefix: true
end
