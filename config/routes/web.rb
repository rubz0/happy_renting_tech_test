root "home#index"

resources :users, only: :index
resources :projects, only: :index

get "users/*", to: "users#index"
get "projects/*", to: "projects#index"
