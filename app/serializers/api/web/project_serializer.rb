module Api::Web
  class ProjectSerializer < ActiveModel::Serializer
    attributes :id,
               :title,
               :description,
               :user_id,
               :user_email,
               :created_at,
               :updated_at
  end
end
