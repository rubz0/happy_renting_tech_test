class Project < ApplicationRecord
  include Decoratable

  belongs_to :user

  validates :title, :description, presence: true
end

