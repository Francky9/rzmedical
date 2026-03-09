<?php

namespace App\Command;

use App\Entity\Admin;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputArgument;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

#[AsCommand(
    name: 'app:create-admin',
    description: 'Créer un utilisateur admin avec mot de passe hashé'
)]
class CreateAdminCommand extends Command
{
    public function __construct(
        private EntityManagerInterface $em,
        private UserPasswordHasherInterface $passwordHasher
    ) {
        parent::__construct();
    }

    protected function configure(): void
    {
        $this
            ->addArgument('rztest', InputArgument::REQUIRED, 'Identifiant de l\'admin')
            ->addArgument('password', InputArgument::REQUIRED, 'Mot de passe de l\'admin');
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $rztest = $input->getArgument('rztest');
        $password = $input->getArgument('password');

        // Création du nouvel admin
        $admin = new Admin();
        $admin->setRztest($rztest);
        $admin->setRoles(['ROLE_ADMIN']);

        // Hash du mot de passe
        $hashedPassword = $this->passwordHasher->hashPassword($admin, $password);
        $admin->setPassword($hashedPassword);

        // Persist et flush
        $this->em->persist($admin);
        $this->em->flush();

        $output->writeln(sprintf('✅ Admin "%s" créé avec succès !', $rztest));

        return Command::SUCCESS;
    }
}
