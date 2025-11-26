class CreateProjects < ActiveRecord::Migration[8.1]
  def change
    create_table :projects do |t|
      t.string :title, null: false, default: ""
      t.text :description, null: false, default: ""
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end
  end
end

