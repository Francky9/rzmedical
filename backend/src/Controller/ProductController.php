<?php

namespace App\Controller;

use App\Entity\Product;
use App\Repository\ProductRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\HttpFoundation\File\Exception\FileException;

#[Route('/api/products')]
class ProductController extends AbstractController
{
    /**
     * Supprime physiquement l'ancienne image si elle existe
     */
    private function deleteOldImage(?string $imagePath): void
    {
        if (!$imagePath) {
            return;
        }

        // Chemin absolu : /var/www/project/public/uploads/products/xxx.jpg
        $fullPath = $this->getParameter('kernel.project_dir') . '/public' . $imagePath;

        if (file_exists($fullPath) && is_file($fullPath)) {
            @unlink($fullPath); 
        }
    }

    #[Route('', name: 'api_products_list', methods: ['GET'])]
    public function list(Request $request, ProductRepository $repo): JsonResponse
    {
        $categorie = $request->query->get('categorie');
        $search    = $request->query->get('search');

        $qb = $repo->createQueryBuilder('p')
            ->orderBy('p.nom', 'ASC');

        // Filtre par catégorie 
        if ($categorie) {
            $qb->andWhere('LOWER(TRIM(p.categorie)) = LOWER(:cat)')
               ->setParameter('cat', trim($categorie));
        }

        // Recherche multi-champs 
        if ($search && trim($search) !== '') {
            $searchTerm = '%' . trim($search) . '%';
            $qb->andWhere('
                LOWER(p.nom) LIKE :search OR
                LOWER(p.reference) LIKE :search OR
                LOWER(p.categorie) LIKE :search OR
                LOWER(p.description) LIKE :search
            ')
               ->setParameter('search', strtolower($searchTerm));
        }

        $products = $qb->getQuery()->getResult();

        return $this->json(
            $products,
            Response::HTTP_OK,
            [],
            ['groups' => 'product:read']
        );
    }

    #[Route('/categories', name: 'api_products_categories', methods: ['GET'])]
    public function getCategories(ProductRepository $repo): JsonResponse
    {
        $categories = $repo->createQueryBuilder('p')
            ->select('DISTINCT TRIM(p.categorie) AS categorie')
            ->where('p.categorie IS NOT NULL')
            ->andWhere('TRIM(p.categorie) != \'\'')
            ->orderBy('categorie', 'ASC')
            ->getQuery()
            ->getResult();

        $flat = array_column($categories, 'categorie');

        return $this->json($flat);
    }

    #[Route('', name: 'api_products_create', methods: ['POST'])]
    #[Route('/{id}', name: 'api_products_update', methods: ['POST'])]
    public function save(
        Request $request,
        EntityManagerInterface $em,
        ProductRepository $repo,
        ?int $id = null
    ): JsonResponse {
        $isNew = $id === null;
        $product = $isNew ? new Product() : $repo->find($id);

        if (!$isNew && !$product) {
            return $this->json(['error' => 'Produit non trouvé'], Response::HTTP_NOT_FOUND);
        }

        $nom = $request->request->get('nom');
        $reference = $request->request->get('reference');
        $prix = $request->request->get('prix');
        $categorie = $request->request->get('categorie');
        $description = $request->request->get('description');

        if (!$nom || !$reference || !$prix || !$categorie) {
            return $this->json(['error' => 'Champs obligatoires manquants'], Response::HTTP_BAD_REQUEST);
        }

        $product->setNom($nom);
        $product->setReference($reference);
        $product->setPrix($prix);
        $product->setCategorie($categorie);
        $product->setDescription($description ?: null);

        /** @var UploadedFile|null $imageFile */
        $imageFile = $request->files->get('image');

        if ($imageFile) {
            // Si c'est un UPDATE → supprimer l'ancienne image AVANT d'enregistrer la nouvelle
            if (!$isNew && $product->getImage()) {
                $this->deleteOldImage($product->getImage());
            }

            $originalName = pathinfo($imageFile->getClientOriginalName(), PATHINFO_FILENAME);
            $safeName = preg_replace('/[^A-Za-z0-9\-]/', '', $originalName);
            $newFilename = $safeName . '-' . uniqid() . '.' . $imageFile->guessExtension();

            try {
                $imageFile->move(
                    $this->getParameter('uploads_directory') . '/products',
                    $newFilename
                );
                $product->setImage('/uploads/products/' . $newFilename);
            } catch (FileException $e) {
                return $this->json(['error' => 'Échec upload image : ' . $e->getMessage()], Response::HTTP_BAD_REQUEST);
            }
        }
        // Si aucune nouvelle image n'est envoyée → on garde l'ancienne 

        if ($isNew) {
            $em->persist($product);
        }

        $em->flush();

        return $this->json(
            $product,
            $isNew ? Response::HTTP_CREATED : Response::HTTP_OK,
            [],
            ['groups' => 'product:read']
        );
    }

    #[Route('/{id}', name: 'api_products_delete', methods: ['DELETE'])]
    public function delete(int $id, ProductRepository $repo, EntityManagerInterface $em): JsonResponse
    {
        $product = $repo->find($id);
        if (!$product) {
            return $this->json(['error' => 'Produit non trouvé'], Response::HTTP_NOT_FOUND);
        }

        // Supprime l'image AVANT de supprimer l'entité
        if ($product->getImage()) {
            $this->deleteOldImage($product->getImage());
        }

        $em->remove($product);
        $em->flush();

        return $this->json(null, Response::HTTP_NO_CONTENT);
    }
}