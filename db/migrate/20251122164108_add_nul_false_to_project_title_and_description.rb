class AddNulFalseToProjectTitleAndDescription < ActiveRecord::Migration[8.1]
  def change
    change_column_null :projects, :title, false
    change_column_null :projects, :description, false
  end
end
