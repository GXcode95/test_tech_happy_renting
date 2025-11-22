require 'rails_helper'

module Api::Web
  RSpec.describe ProjectsController, type: :request do
    describe 'GET #index' do
      let(:projects) { create_list(:project, 2) }

      before { projects && get('/api/web/projects.json') }

      it { expect(response).to have_http_status(:ok) }
      it { expect(response.content_type).to include('application/json') }
      it { expect(response.parsed_body.size).to eq(2) }
    end

    describe "GET #show" do
      context 'with existing project' do
        let(:project) { create(:project) }

        before { get("/api/web/projects/#{project.id}.json") }

        it { expect(response).to have_http_status(:ok) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['id']).to eq(project.id) }
      end

      context 'with unexisting project' do
        before { get("/api/web/projects/9999.json") }

        it { expect(response).to have_http_status(:not_found) }
      end
    end

    describe "POST #create" do
      before { post('/api/web/projects.json', params: params) }

      context 'with valid params' do
        let(:params) { { project: attributes_for(:project, title: 'title') } }

        it { expect(response).to have_http_status(:created) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['title']).to eq('title') }
      end

      context 'with invalid params' do
        let(:params) { { project: attributes_for(:project, title: nil) } }

        it { expect(response).to have_http_status(:unprocessable_content) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['errors']).to include("Title can't be blank") }
      end
    end

    describe "PUT #update" do
      let(:project) { create(:project) }

      before { put("/api/web/projects/#{project.id}.json", params: params) }

      context 'with valid params' do
        let(:params) { { project: { title: 'UpdatedTitle' } } }

        it { expect(response).to have_http_status(:ok) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['title']).to eq('UpdatedTitle') }
      end

      context 'with invalid params' do
        let(:params) { { project: { title: nil } } }

        it { expect(response).to have_http_status(:unprocessable_content) }
        it { expect(response.content_type).to include('application/json') }
        it { expect(response.parsed_body['errors']).to include("Title can't be blank") }
      end
    end

    describe "DELETE #destroy" do
      let(:project) { create(:project) }

      before { delete("/api/web/projects/#{project.id}.json") }

      it { expect(response).to have_http_status(:ok) }
      it { expect(response.content_type).to include('application/json') }
      it { expect(response.parsed_body['message']).to eq('Project deleted successfully') }
    end
  end
end
