import { User } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, 
         ManyToOne, OneToMany, CreateDateColumn, 
         Unique} from 'typeorm';

@Entity('companies')
@Unique(['name'])
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ nullable: true })
  website: string;

  @Column({ nullable: true, type: 'text' })
  about: string;

  @ManyToOne(() => User, { eager: false })
  owner: User;

  @Column()
  ownerId: string;

  @CreateDateColumn()
  createdAt: Date;
}