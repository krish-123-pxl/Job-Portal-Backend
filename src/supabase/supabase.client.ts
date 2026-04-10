import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClient } from "@supabase/supabase-js";

@Injectable()
export class SupabaseService {
  private client;

  constructor(private configService: ConfigService) {
    this.client = createClient(
      this.configService.get<string>("PROJECT_URL")!,
      this.configService.get<string>("SUPABASE_SERVICE_ROLE_KEY")!
    );
  }

  getClient() {
    return this.client;
  }
}