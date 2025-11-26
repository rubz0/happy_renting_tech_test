module Api
  module Web
    class ProjectsController < ApplicationController
      before_action :get_project, only: [:show, :update, :destroy]

      def index
        render json: Project.all
      end

      def show
        render json: @project
      end

      def create
        project = Project.new(project_params)

        if project.save
          render json: project, status: :created
        else
          render json: { errors: project.errors.full_messages }, status: :unprocessable_content
        end
      end

      def update
        if @project.update(project_params)
          render json: @project
        else
          render json: { errors: @project.errors.full_messages }, status: :unprocessable_content
        end
      end

      def destroy
        if @project.destroy
          render json: { message: "Project deleted successfully" }, status: :ok
        else
          render json: { errors: @project.errors.full_messages }, status: :unprocessable_content
        end
      end

      private

      def get_project
        @project = Project.find(params[:id])
      end

      def project_params
        params.require(:project).permit(:title, :description, :user_id)
      end
    end
  end
end

