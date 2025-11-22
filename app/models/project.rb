class Project < ApplicationRecord
  belongs_to :user

  validates :title, presence: true
  validates :description, presence: true

  def user_email
    user.email
  end
end
