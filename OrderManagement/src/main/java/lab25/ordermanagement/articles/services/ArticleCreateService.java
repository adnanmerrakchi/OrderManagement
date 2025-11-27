package lab25.ordermanagement.articles.services;

import lab25.ordermanagement.articles.dto.ArticleCreateDTO;
import lab25.ordermanagement.articles.dto.ArticleDTO;
import lab25.ordermanagement.articles.mapper.ArticleMapper;
import lab25.ordermanagement.articles.models.ArticleEntity;
import lab25.ordermanagement.articles.repositories.ArticleRepository;
import org.springframework.stereotype.Service;

@Service
public class ArticleCreateService {

    private final ArticleRepository articleRepository;
    private final ArticleMapper articleMapper;


    public ArticleCreateService(ArticleRepository articleRepository, ArticleMapper articleMapper) {
        this.articleRepository = articleRepository;
        this.articleMapper = articleMapper;
    }

    public ArticleDTO createArticle(ArticleCreateDTO articleCreateDTO){
        ArticleEntity save = articleRepository.save(articleMapper.toEntity(articleCreateDTO));
        return articleMapper.toDTO(save);
    }

}
