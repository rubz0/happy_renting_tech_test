require 'rails_helper'

RSpec.describe Project, type: :model do
  describe 'db' do
    it_behaves_like 'decoratable'

    describe 'columns' do
      it { is_expected.to have_db_column(:id).of_type(:integer).with_options(null: false, primary: true) }
      it { is_expected.to have_db_column(:title).of_type(:string).with_options(default: '', null: false) }
      it { is_expected.to have_db_column(:description).of_type(:text).with_options(default: '', null: false) }
      it { is_expected.to have_db_column(:user_id).of_type(:integer).with_options(null: false) }
      it { is_expected.to have_db_column(:created_at).of_type(:datetime).with_options(null: false) }
      it { is_expected.to have_db_column(:updated_at).of_type(:datetime).with_options(null: false) }
    end

    describe 'indexes' do
      it { is_expected.to have_db_index(:user_id) }
    end
  end

  describe 'associations' do
    it { is_expected.to belong_to(:user) }
  end

  describe 'validations' do
    it { is_expected.to validate_presence_of(:title) }
    it { is_expected.to validate_presence_of(:description) }
  end
end


