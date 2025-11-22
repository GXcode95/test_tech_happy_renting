require 'rails_helper'

RSpec.describe Project, type: :model do
  describe 'db' do
    describe 'columns' do
      it { is_expected.to have_db_column(:id).of_type(:integer).with_options(null: false, primary: true) }
      it { is_expected.to have_db_column(:title).of_type(:string).with_options(null: false) }
      it { is_expected.to have_db_column(:description).of_type(:text).with_options(null: false) }
      it { is_expected.to have_db_column(:created_at).of_type(:datetime).with_options(null: false) }
      it { is_expected.to have_db_column(:updated_at).of_type(:datetime).with_options(null: false) }
    end

    describe 'indexes' do
      it { is_expected.to have_db_index(:user_id) }
    end
  end

  describe 'validations' do
    it { is_expected.to validate_presence_of(:title) }
    it { is_expected.to validate_presence_of(:description) }
  end

  describe 'relationships' do
    it { is_expected.to belong_to(:user) }
  end

  describe 'delegations' do
    it { is_expected.to delegate_method(:user_email).to(:user).as(:email) }
  end
end
