require 'rails_helper'

module Api::Web
  RSpec.describe ProjectsController, type: :request do
    describe 'GET #index' do
      let(:user) { create(:user) }
      let(:projects) { create_list(:project, 2, user: user) }

      before { projects && get('/api/web/projects.json') }

      it { expect(response).to have_http_status(:ok) }
      it { expect(response.content_type).to include('application/json') }
      it { expect(response.parsed_body.size).to eq(2) }
    end

    describe "GET #show" do
      let(:user) { create(:user) }
      let(:project) { create(:project, user: user) }

      context 'with existing project' do
        before { get("/api/web/projects/#{project.id}.json") }

        it { expect(response).to have_http_status(:ok) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['id']).to eq(project.id) }
        it { expect(response.parsed_body['title']).to eq(project.title) }
        it { expect(response.parsed_body['description']).to eq(project.description) }
        it { expect(response.parsed_body['user_id']).to eq(project.user_id) }
      end

      context 'with unexisting project' do
        before { get("/api/web/projects/9999.json") }

        it { expect(response).to have_http_status(:not_found) }
      end
    end

    describe "POST #create" do
      let(:user) { create(:user) }

      before { post('/api/web/projects.json', params: params) }

      context 'with valid params' do
        let(:params) do
          {
            project: {
              title: 'New Project',
              description: 'This is a new project description',
              user_id: user.id
            }
          }
        end

        it { expect(response).to have_http_status(:created) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['title']).to eq('New Project') }
        it { expect(response.parsed_body['description']).to eq('This is a new project description') }
        it { expect(response.parsed_body['user_id']).to eq(user.id) }
      end

      context 'with invalid params' do
        let(:params) do
          {
            project: {
              title: nil,
              description: 'Description',
              user_id: user.id
            }
          }
        end

        it { expect(response).to have_http_status(:unprocessable_content) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['errors']).to include("Title can't be blank") }
      end

      context 'with missing description' do
        let(:params) do
          {
            project: {
              title: 'Project Title',
              description: nil,
              user_id: user.id
            }
          }
        end

        it { expect(response).to have_http_status(:unprocessable_content) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['errors']).to include("Description can't be blank") }
      end
    end

    describe "PUT #update" do
      let(:user) { create(:user) }
      let(:project) { create(:project, user: user) }

      before { put("/api/web/projects/#{project.id}.json", params: params) }

      context 'with valid params' do
        let(:params) do
          {
            project: {
              title: 'Updated Project Title',
              description: project.description
            }
          }
        end

        it { expect(response).to have_http_status(:ok) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['title']).to eq('Updated Project Title') }
      end

      context 'with invalid params' do
        let(:params) { { project: { title: nil } } }

        it { expect(response).to have_http_status(:unprocessable_content) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['errors']).to include("Title can't be blank") }
      end
    end

    describe "DELETE #destroy" do
      let(:user) { create(:user) }
      let(:project) { create(:project, user: user) }

      before { delete("/api/web/projects/#{project.id}.json") }

      it { expect(response).to have_http_status(:ok) }
      it { expect(response.content_type).to include('application/json') }
      it { expect(response.parsed_body['message']).to eq('Project deleted successfully') }
    end
  end
end


